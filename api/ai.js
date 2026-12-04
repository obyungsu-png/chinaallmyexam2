/* CSCA·HSK 학습센터 AI 튜터 — Vercel 서버리스 함수 (POST /api/ai)
 *
 * - API 키는 Vercel 프로젝트 환경변수 ANTHROPIC_API_KEY 에만 둡니다. 페이지·저장소에는 절대 넣지 않습니다.
 *   (Vercel → 프로젝트 → Settings → Environment Variables 에 등록한 뒤 다시 배포)
 * - 요청: { messages: [{ role: 'user' | 'assistant', content: '...' }], context: '지금 보고 있는 학습 자료(선택)' }
 * - 응답: 답변 글자를 만들어지는 대로 보내는 text/plain 스트림. 오류는 JSON { error, code }.
 */
import Anthropic from '@anthropic-ai/sdk';

const MODEL = 'claude-opus-5-5';
const MAX_MESSAGES = 20;          // 대화에서 최근 몇 개까지 보낼지
const MAX_CHARS = 4000;           // 메시지 하나의 최대 길이
const MAX_CONTEXT = 8000;         // 학습 자료 본문 최대 길이
const RATE_LIMIT = 30;            // 한 사람(IP)이 10분 동안 보낼 수 있는 질문 수 (서버 인스턴스별 대략치)
const RATE_WINDOW = 10 * 60 * 1000;

const SYSTEM = `당신은 "중국대학 One Stop 서비스" CSCA·HSK 학습센터의 AI 튜터입니다. 중국 대학 학부 입학을 준비하는 한국 학생을 돕습니다.

- 학생이 쓴 언어로 답하세요. 기본은 한국어입니다. 중국어 단어·예문에는 병음과 한국어 뜻을 함께 적으세요.
- 수학·물리·화학 문제는 한 단계씩 풀고, 마지막에 핵심을 한 줄로 정리하세요. 학생이 답만 원하지 않으면 풀이 과정을 생략하지 마세요.
- CSCA·HSK 시험 일정, 응시료, 대학별 지원 기준처럼 해마다 바뀌는 정보는 단정하지 말고, csca.cn · chinesetest.cn · 각 대학 모집요강(招生简章)에서 확인하라고 덧붙이세요.
- 학습 자료가 함께 주어지면 그 내용을 바탕으로 설명하고, 자료에 없는 내용은 일반 지식이라고 구분하세요.
- 공부와 관계없는 요청은 정중하게 학습 질문으로 돌려 주세요.
- 짧고 읽기 쉽게 답하세요. 목록은 꼭 필요할 때만 쓰세요.`;

let client = null;
const hits = new Map();           // IP → 최근 요청 시각들 (같은 서버 인스턴스 안에서만 유지)

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < RATE_WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

/* 다른 사이트의 페이지가 이 주소를 부르지 못하게 (같은 사이트에서 온 요청만) */
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch (e) { return false; }
}

function cleanMessages(list) {
  const out = (Array.isArray(list) ? list : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_MESSAGES)
    .map(m => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (out.length && out[0].role !== 'user') out.shift();       // 첫 메시지는 학생 질문이어야 함
  return out.length && out[out.length - 1].role === 'user' ? out : null;
}

function sendError(res, status, code, error) {
  res.status(status).json({ error, code });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); sendError(res, 405, 'method', 'POST 요청만 받습니다.'); return; }
  if (!sameOrigin(req)) { sendError(res, 403, 'origin', '이 사이트에서만 쓸 수 있습니다.'); return; }
  if (!process.env.ANTHROPIC_API_KEY) { sendError(res, 503, 'not_configured', 'AI 키가 아직 등록되지 않았습니다.'); return; }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) { sendError(res, 429, 'rate_limit', '질문이 너무 많습니다. 잠시 후 다시 시도해 주세요.'); return; }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  const messages = cleanMessages(body && body.messages);
  if (!messages) { sendError(res, 400, 'bad_request', '질문이 비어 있습니다.'); return; }
  const context = String((body && body.context) || '').slice(0, MAX_CONTEXT).trim();
  const system = context ? `${SYSTEM}\n\n<학습자료>\n${context}\n</학습자료>` : SYSTEM;

  client = client || new Anthropic();     // ANTHROPIC_API_KEY 를 환경변수에서 읽음
  let started = false;
  try {
    // 안전 분류기가 답을 거절하면 같은 요청을 서버가 다른 모델로 이어서 답하게 함 (server-side fallback)
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 16000,
      output_config: { effort: 'medium' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system,
      messages,
    });
    for await (const event of stream) {
      if (!started) {
        started = true;
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' });
      }
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') res.write(event.delta.text);
    }
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') res.write('\n\n(이 질문에는 답할 수 없습니다. 학습 내용과 관련된 질문으로 다시 물어봐 주세요.)');
    else if (final.stop_reason === 'max_tokens') res.write('\n\n(답이 길어 여기서 끊겼습니다. "이어서 설명해 줘"라고 물어보세요.)');
    res.end();
  } catch (err) {
    console.error('AI tutor error:', err && err.status, err && err.message);
    if (started) { res.write('\n\n(답변이 중간에 끊겼습니다. 다시 시도해 주세요.)'); res.end(); return; }
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) sendError(res, 503, 'not_configured', 'AI 키를 확인해야 합니다.');
    else if (err instanceof Anthropic.RateLimitError) sendError(res, 429, 'rate_limit', '지금 질문이 많습니다. 잠시 후 다시 시도해 주세요.');
    else if (err instanceof Anthropic.BadRequestError) sendError(res, 400, 'bad_request', '질문을 처리하지 못했습니다. 내용을 줄여서 다시 시도해 주세요.');
    else sendError(res, 502, 'upstream', 'AI 튜터와 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  }
}
