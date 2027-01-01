/* CSCA 단어장. 단어 출제 도구와 모의고사 연습 모드의 단어장이 함께 쓴다.
   @영역id 이름 / #단원 / 中文|병음|한국어|English|영영 풀이 (한 줄에 하나, 중국어 일반 어휘는 영영 풀이 없음) */
window.VOCAB = `
@math 수학
#집합과 부등식
集合|jíhé|집합|set|a collection of distinct objects
元素|yuánsù|원소|element|one of the objects in a set
交集|jiāojí|교집합|intersection|the elements that two sets have in common
并集|bìngjí|합집합|union|all the elements that are in at least one of two sets
补集|bǔjí|여집합|complement|the elements of the whole set that are not in a given set
子集|zǐjí|부분집합|subset|a set whose elements all belong to another set
真子集|zhēnzǐjí|진부분집합|proper subset|a subset that is not equal to the whole set
空集|kōngjí|공집합|empty set|the set that has no elements
自然数|zìránshù|자연수|natural number|a number such as 0, 1, 2, 3, used for counting
整数|zhěngshù|정수|integer|a whole number, positive, negative or zero
有理数|yǒulǐshù|유리수|rational number|a number that can be written as a fraction of two integers
实数|shíshù|실수|real number|any number on the number line
不等式|bùděngshì|부등식|inequality|a statement that one quantity is greater or less than another
解集|jiějí|해집합|solution set|all the values that make an equation or inequality true
一元二次不等式|yīyuán èrcì bùděngshì|이차부등식|quadratic inequality|an inequality whose highest power of x is 2
分式不等式|fēnshì bùděngshì|분수부등식|rational inequality|an inequality that contains a fraction with x in the denominator
区间|qūjiān|구간|interval|all the numbers between two end points
绝对值|juéduìzhí|절댓값|absolute value|the distance of a number from zero
大于|dàyú|~보다 크다|greater than|having a larger value
小于|xiǎoyú|~보다 작다|less than|having a smaller value
#함수
函数|hánshù|함수|function|a rule that gives exactly one output for each input
定义域|dìngyìyù|정의역|domain|all the input values for which a function is defined
值域|zhíyù|치역|range|all the output values that a function can take
反函数|fǎnhánshù|역함수|inverse function|the function that undoes another function
奇函数|jīhánshù|홀함수|odd function|a function with f(−x) = −f(x), symmetric about the origin
偶函数|ǒuhánshù|짝함수|even function|a function with f(−x) = f(x), symmetric about the y-axis
单调递增|dāndiào dìzēng|단조증가|monotonically increasing|always going up as x gets larger
单调递减|dāndiào dìjiǎn|단조감소|monotonically decreasing|always going down as x gets larger
最大值|zuìdàzhí|최댓값|maximum|the greatest value of a function
最小值|zuìxiǎozhí|최솟값|minimum|the least value of a function
零点|língdiǎn|영점|zero|a value of x that makes f(x) equal to 0
图像|túxiàng|그래프|graph|a picture of a function on the coordinate plane
对称|duìchèn|대칭|symmetry|the property of looking the same after a reflection or rotation
指数函数|zhǐshù hánshù|지수함수|exponential function|a function of the form y = aˣ
对数函数|duìshù hánshù|로그함수|logarithmic function|a function of the form y = logₐx
幂函数|mìhánshù|거듭제곱 함수|power function|a function of the form y = xᵃ
对数|duìshù|로그|logarithm|the power to which a base must be raised to give a number
底数|dǐshù|밑|base (of a power)|the number that is raised to a power
指数|zhǐshù|지수|exponent|the small number that shows how many times to multiply
幂|mì|거듭제곱|power (of a number)|the result of multiplying a number by itself several times
定点|dìngdiǎn|정점(늘 지나는 점)|fixed point|a point that a curve always passes through
导数|dǎoshù|도함수·미분계수|derivative|the rate at which a function changes
极限|jíxiàn|극한|limit|the value that a function gets closer and closer to
常数|chángshù|상수|constant|a value that does not change
系数|xìshù|계수|coefficient|the number multiplied by a variable
方程|fāngchéng|방정식|equation|a statement that two expressions are equal
#삼각함수
三角函数|sānjiǎo hánshù|삼각함수|trigonometric function|a function of an angle, such as sine or cosine
正弦|zhèngxián|사인|sine|the ratio of the opposite side to the hypotenuse
余弦|yúxián|코사인|cosine|the ratio of the adjacent side to the hypotenuse
正切|zhèngqiē|탄젠트|tangent|the ratio of the opposite side to the adjacent side
终边|zhōngbiān|각의 종변|terminal side|the ray where an angle ends after turning
象限|xiàngxiàn|사분면|quadrant|one of the four parts of the coordinate plane
锐角|ruìjiǎo|예각|acute angle|an angle smaller than 90°
钝角|dùnjiǎo|둔각|obtuse angle|an angle between 90° and 180°
直角|zhíjiǎo|직각|right angle|an angle of exactly 90°
诱导公式|yòudǎo gōngshì|유도 공식|reduction formula|a rule that changes an angle such as π + α into α
二倍角公式|èrbèijiǎo gōngshì|배각 공식|double-angle formula|a formula for sin 2α, cos 2α or tan 2α
半角公式|bànjiǎo gōngshì|반각 공식|half-angle formula|a formula for the sine or cosine of α/2
周期函数|zhōuqī hánshù|주기함수|periodic function|a function whose values repeat at regular intervals
最小正周期|zuìxiǎo zhèngzhōuqī|최소 양의 주기|least positive period|the shortest positive length after which a function repeats
有界|yǒujiè|유계인|bounded|never going beyond a certain value
#수열
数列|shùliè|수열|sequence|a list of numbers in a definite order
等差数列|děngchā shùliè|등차수열|arithmetic sequence|a sequence in which the difference between neighbouring terms is constant
等比数列|děngbǐ shùliè|등비수열|geometric sequence|a sequence in which the ratio of neighbouring terms is constant
首项|shǒuxiàng|첫째항|first term|the term that begins a sequence
公差|gōngchā|공차|common difference|the constant difference in an arithmetic sequence
公比|gōngbǐ|공비|common ratio|the constant ratio in a geometric sequence
通项公式|tōngxiàng gōngshì|일반항|general term|a formula that gives the nth term directly
等差中项|děngchā zhōngxiàng|등차중항|arithmetic mean|the middle term of three numbers in arithmetic sequence
等比中项|děngbǐ zhōngxiàng|등비중항|geometric mean|the middle term of three numbers in geometric sequence
递推公式|dìtuī gōngshì|점화식|recurrence relation|a rule that gives each term from the one before it
#직선·원·원뿔곡선
直线|zhíxiàn|직선|straight line|a line that goes on forever without bending
斜率|xiélǜ|기울기|slope|the number that shows how steep a line is
倾斜角|qīngxiéjiǎo|경사각|angle of inclination|the angle between a line and the positive x-axis
截距|jiéjù|절편|intercept|the point where a line crosses an axis
交点|jiāodiǎn|교점|intersection point|the point where two lines or curves meet
原点|yuándiǎn|원점|origin|the point (0, 0)
中点|zhōngdiǎn|중점|midpoint|the point halfway between two points
坐标|zuòbiāo|좌표|coordinates|the numbers that give the position of a point
平行|píngxíng|평행하다|parallel|always the same distance apart and never meeting
垂直|chuízhí|수직이다|perpendicular|meeting at a right angle
圆心|yuánxīn|원의 중심|center of a circle|the point at the same distance from every point of a circle
半径|bànjìng|반지름|radius|the distance from the center of a circle to its edge
直径|zhíjìng|지름|diameter|a line through the center that joins two points of a circle
椭圆|tuǒyuán|타원|ellipse|an oval curve with two foci
双曲线|shuāngqūxiàn|쌍곡선|hyperbola|a curve with two separate branches and two foci
抛物线|pāowùxiàn|포물선|parabola|the U-shaped curve of a quadratic function
焦点|jiāodiǎn|초점|focus|a special fixed point used to define a conic curve
焦距|jiāojù|초점 사이 거리(2c)|focal distance|the distance between the two foci
准线|zhǔnxiàn|준선|directrix|the fixed line used to define a parabola
离心率|líxīnlǜ|이심률|eccentricity|the number c/a, which shows the shape of a conic curve
长轴|chángzhóu|장축|major axis|the longest line across an ellipse
短轴|duǎnzhóu|단축|minor axis|the shortest line across an ellipse
顶点|dǐngdiǎn|꼭짓점|vertex|a corner of a figure or the turning point of a parabola
#벡터·복소수·확률
向量|xiàngliàng|벡터|vector|a quantity that has both size and direction
数量积|shùliàngjī|내적|dot product|the number a₁b₁ + a₂b₂ made from two vectors
夹角|jiājiǎo|사잇각|included angle|the angle between two lines or vectors
共线|gòngxiàn|한 직선 위에 있다|collinear|lying on the same line
复数|fùshù|복소수|complex number|a number of the form a + bi
虚数单位|xūshù dānwèi|허수단위|imaginary unit|the number i, whose square is −1
共轭复数|gòng'è fùshù|켤레복소수|complex conjugate|the number a − bi for a + bi
模|mó|절댓값(크기)|modulus|the distance of a complex number from the origin
复平面|fùpíngmiàn|복소평면|complex plane|the plane on which complex numbers are drawn as points
概率|gàilǜ|확률|probability|a number from 0 to 1 that shows how likely an event is
随机|suíjī|무작위로|at random|without any pattern or choice
不放回|bù fànghuí|되돌려 놓지 않고|without replacement|not putting a drawn object back
至少|zhìshǎo|적어도|at least|not less than a certain number
相互独立|xiānghù dúlì|서로 독립이다|mutually independent|not affecting the chance of each other
平均数|píngjūnshù|평균|mean|the total divided by how many numbers there are
中位数|zhōngwèishù|중앙값|median|the middle number when the data are in order
众数|zhòngshù|최빈값|mode|the value that appears most often
方差|fāngchā|분산|variance|a measure of how spread out data are
总体|zǒngtǐ|모집단|population|the whole group that is being studied
排列|páiliè|순열|permutation|an arrangement in which order matters
组合|zǔhé|조합|combination|a selection in which order does not matter
#수와 도형의 기본 말
加|jiā|더하다|add|to put numbers together
减|jiǎn|빼다|subtract|to take one number away from another
乘|chéng|곱하다|multiply|to add a number to itself a given number of times
除|chú|나누다|divide|to split a number into equal parts
和|hé|합|sum|the result of adding
差|chā|차|difference|the result of subtracting
积|jī|곱|product|the result of multiplying
商|shāng|몫|quotient|the result of dividing
等于|děngyú|~와 같다|equal to|having the same value
余数|yúshù|나머지|remainder|what is left after dividing
正数|zhèngshù|양수|positive number|a number greater than zero
负数|fùshù|음수|negative number|a number less than zero
分数|fēnshù|분수|fraction|a number written as one integer over another
小数|xiǎoshù|소수|decimal|a number with digits after a point
百分数|bǎifēnshù|백분율|percentage|a number out of one hundred
倍数|bèishù|배수|multiple|a number made by multiplying by an integer
因数|yīnshù|인수(약수)|factor|a number that divides another exactly
倒数|dàoshù|역수|reciprocal|one divided by a number
平方|píngfāng|제곱|square|a number multiplied by itself
平方根|píngfānggēn|제곱근|square root|a number whose square is the given number
未知数|wèizhīshù|미지수|unknown|a letter for a value to be found
三角形|sānjiǎoxíng|삼각형|triangle|a figure with three sides
正方形|zhèngfāngxíng|정사각형|square (shape)|a figure with four equal sides and four right angles
长方形|chángfāngxíng|직사각형|rectangle|a figure with four right angles
平行四边形|píngxíng sìbiānxíng|평행사변형|parallelogram|a four-sided figure with opposite sides parallel
菱形|língxíng|마름모|rhombus|a parallelogram with four equal sides
梯形|tīxíng|사다리꼴|trapezoid|a four-sided figure with one pair of parallel sides
圆柱|yuánzhù|원기둥|cylinder|a solid with two equal circular ends
圆锥|yuánzhuī|원뿔|cone|a solid with a circular base and one point at the top
球体|qiútǐ|구|sphere|a perfectly round solid
对角线|duìjiǎoxiàn|대각선|diagonal|a line joining two corners that are not next to each other
周长|zhōucháng|둘레|perimeter|the total length around a figure
线段|xiànduàn|선분|line segment|a part of a line between two points
#문제에 나오는 표현
非奇非偶|fēi jī fēi ǒu|홀함수도 짝함수도 아닌|neither odd nor even|having no symmetry about the origin or the y-axis
关于原点对称|guānyú yuándiǎn duìchèn|원점에 대칭이다|symmetric about the origin|looking the same after a half turn about (0, 0)
同一函数|tóngyī hánshù|같은 함수|the same function|having the same domain and the same rule
第二象限|dì'èr xiàngxiàn|제2사분면|second quadrant|the part where x is negative and y is positive
第三象限|dìsān xiàngxiàn|제3사분면|third quadrant|the part where x and y are both negative
前n项和|qián n xiàng hé|앞 n항의 합|sum of the first n terms|the total of the terms from the first to the nth
随机抽取|suíjī chōuqǔ|무작위로 뽑다|drawn randomly|taken out without choosing
勾股定理|gōugǔ dìnglǐ|피타고라스 정리|Pythagorean theorem|the rule a² + b² = c² for a right triangle
几何|jǐhé|기하|geometry|the study of shapes and space
@phys 물리
#단위와 운동
物理量|wùlǐliàng|물리량|physical quantity|something in physics that can be measured
标量|biāoliàng|스칼라|scalar|a quantity that has size but no direction
矢量|shǐliàng|벡터|vector quantity|a quantity that has both size and direction
国际单位制|guójì dānwèizhì|국제 단위계|International System of Units|the standard system of units, such as the metre and the second
质点|zhìdiǎn|질점|particle|an object treated as a point with mass but no size
参考系|cānkǎoxì|기준계|reference frame|the object against which motion is described
位移|wèiyí|변위|displacement|the change in position, with its direction
路程|lùchéng|이동 거리|distance traveled|the total length of the path
速度|sùdù|속도|velocity|how fast and in which direction an object moves
速率|sùlǜ|속력|speed|how fast an object moves, without direction
加速度|jiāsùdù|가속도|acceleration|the rate at which velocity changes
匀速直线运动|yúnsù zhíxiàn yùndòng|등속 직선 운동|uniform linear motion|motion in a straight line at a constant speed
匀加速直线运动|yúnjiāsù zhíxiàn yùndòng|등가속도 직선 운동|uniformly accelerated linear motion|straight motion with a constant acceleration
自由落体运动|zìyóu luòtǐ yùndòng|자유 낙하 운동|free fall|falling from rest under gravity alone
静止|jìngzhǐ|정지하다|at rest|not moving
初速度|chūsùdù|처음 속도|initial velocity|the velocity at the beginning
末速度|mòsùdù|나중 속도|final velocity|the velocity at the end
#힘과 뉴턴 법칙
力|lì|힘|force|a push or a pull
重力|zhònglì|중력(무게)|gravity|the force with which the Earth pulls an object
质量|zhìliàng|질량|mass|the amount of matter in an object
合力|hélì|알짜힘(합력)|resultant force|the single force equal to all the forces together
弹力|tánlì|탄성력|elastic force|the force of a stretched or pressed object
支持力|zhīchílì|수직 항력|normal force|the force with which a surface pushes back
拉力|lālì|당기는 힘|pulling force|a force that pulls an object or a rope
压力|yālì|누르는 힘|pressing force|the force that pushes on a surface
摩擦力|mócālì|마찰력|friction|the force that opposes sliding between surfaces
动摩擦因数|dòngmócā yīnshù|운동 마찰 계수|coefficient of kinetic friction|the ratio of sliding friction to the normal force
最大静摩擦力|zuìdà jìngmócālì|최대 정지 마찰력|maximum static friction|the greatest friction before an object starts to slide
作用点|zuòyòngdiǎn|작용점|point of application|the place where a force acts
弹簧|tánhuáng|용수철|spring|a coil that returns to its shape after stretching
劲度系数|jìndù xìshù|용수철 상수|spring constant|the force needed to stretch a spring by one unit
原长|yuáncháng|원래 길이|natural length|the length of a spring with no force on it
斜面|xiémiàn|빗면|inclined plane|a flat surface that slopes
倾角|qīngjiǎo|빗면의 경사각|inclination angle|the angle between a slope and the horizontal
光滑|guānghuá|매끄럽다(마찰 없음)|smooth|having no friction
粗糙|cūcāo|거칠다(마찰 있음)|rough|having friction
惯性|guànxìng|관성|inertia|the tendency to keep the same state of motion
平衡状态|pínghéng zhuàngtài|평형 상태|equilibrium|the state in which the resultant force is zero
作用力|zuòyònglì|작용(힘)|action force|one of the two forces in an interaction
反作用力|fǎnzuòyònglì|반작용(힘)|reaction force|the equal and opposite force to an action
#포물선·원운동과 운동량
平抛运动|píngpāo yùndòng|수평 투사 운동|projectile motion|the motion of an object thrown horizontally
空气阻力|kōngqì zǔlì|공기 저항|air resistance|the force of air against a moving object
阻力|zǔlì|저항력|resistance force|a force that slows a moving object
匀速圆周运动|yúnsù yuánzhōu yùndòng|등속 원운동|uniform circular motion|motion in a circle at a constant speed
线速度|xiànsùdù|선속도|linear velocity|the speed along the circle
角速度|jiǎosùdù|각속도|angular velocity|the angle turned through per second
周期|zhōuqī|주기|period|the time for one complete turn or vibration
向心加速度|xiàngxīn jiāsùdù|구심 가속도|centripetal acceleration|the acceleration toward the center of a circle
向心力|xiàngxīnlì|구심력|centripetal force|the force toward the center that keeps an object in a circle
轨迹|guǐjì|궤적|trajectory|the path of a moving object
动量|dòngliàng|운동량|momentum|mass multiplied by velocity
冲量|chōngliàng|충격량|impulse|force multiplied by the time it acts
碰撞|pèngzhuàng|충돌|collision|the event of two objects hitting each other
完全非弹性碰撞|wánquán fēitánxìng pèngzhuàng|완전 비탄성 충돌|perfectly inelastic collision|a collision after which the objects move together
守恒|shǒuhéng|보존되다|conserved|staying the same in total
#일·에너지·진동
做功|zuògōng|일을 하다|do work|to transfer energy by a force that moves an object
功率|gōnglǜ|일률·전력|power|the work done per second
动能|dòngnéng|운동 에너지|kinetic energy|the energy of a moving object
重力势能|zhònglì shìnéng|중력 위치 에너지|gravitational potential energy|the energy an object has because of its height
弹性势能|tánxìng shìnéng|탄성 위치 에너지|elastic potential energy|the energy stored in a stretched spring
机械能|jīxiènéng|역학적 에너지|mechanical energy|the total of kinetic and potential energy
效率|xiàolǜ|효율|efficiency|the useful part of the energy put in
简谐运动|jiǎnxié yùndòng|단진동|simple harmonic motion|a regular vibration about a middle position
弹簧振子|tánhuáng zhènzǐ|용수철 진자|spring oscillator|an object vibrating on a spring
平衡位置|pínghéng wèizhì|평형 위치|equilibrium position|the middle position of a vibration
回复力|huífùlì|복원력|restoring force|the force that pulls an object back to the middle
振幅|zhènfú|진폭|amplitude|the greatest distance from the middle position
频率|pínlǜ|진동수|frequency|the number of vibrations per second
波长|bōcháng|파장|wavelength|the distance between two neighbouring crests
波速|bōsù|파동의 속력|wave speed|how fast a wave travels
横波|héngbō|횡파|transverse wave|a wave in which the vibration is at right angles to its direction
纵波|zòngbō|종파|longitudinal wave|a wave in which the vibration is along its direction
介质|jièzhì|매질|medium|the material through which a wave travels
声波|shēngbō|음파|sound wave|a vibration that we can hear
#전기장과 회로
电荷|diànhè|전하|electric charge|the property that makes objects attract or repel electrically
点电荷|diǎndiànhè|점전하|point charge|a charged object treated as a point
库仑力|kùlúnlì|쿨롱 힘|Coulomb force|the force between two electric charges
电场|diànchǎng|전기장|electric field|the space in which a charge feels an electric force
匀强电场|yúnqiáng diànchǎng|균일한 전기장|uniform electric field|a field that is the same at every point
电场强度|diànchǎng qiángdù|전기장 세기|electric field strength|the force on each unit of charge
电场线|diànchǎngxiàn|전기력선|electric field line|a line that shows the direction of an electric field
电势|diànshì|전위|electric potential|the potential energy of each unit of charge
电势差|diànshìchā|전위차|potential difference|the difference in potential between two points
摩擦起电|mócā qǐdiàn|마찰 전기|charging by friction|making objects charged by rubbing them
电流|diànliú|전류|electric current|the charge that flows per second
电压|diànyā|전압|voltage|the push that drives a current
电阻|diànzǔ|저항|resistance|the opposition to the flow of current
串联|chuànlián|직렬연결|in series|connected one after another on a single path
并联|bìnglián|병렬연결|in parallel|connected side by side on separate paths
电动势|diàndòngshì|기전력|electromotive force|the voltage a source gives when no current flows
内阻|nèizǔ|내부 저항|internal resistance|the resistance inside a battery
额定电压|édìng diànyā|정격 전압|rated voltage|the voltage at which a device works normally
电流表|diànliúbiǎo|전류계|ammeter|an instrument that measures current
电压表|diànyābiǎo|전압계|voltmeter|an instrument that measures voltage
滑动变阻器|huádòng biànzǔqì|가변 저항기|rheostat|a resistor whose value can be changed
导线|dǎoxiàn|도선|wire|a metal thread that carries current
横截面|héngjiémiàn|단면|cross-section|the surface made by cutting straight across
导体|dǎotǐ|도체|conductor|a material that lets current flow easily
绝缘体|juéyuántǐ|절연체|insulator|a material that hardly lets current flow
电路|diànlù|회로|circuit|a closed path for electric current
开关|kāiguān|스위치|switch|a device that opens or closes a circuit
电源|diànyuán|전원|power supply|the device that provides the voltage
#자기장과 전자기 유도
磁场|cíchǎng|자기장|magnetic field|the space in which a magnet or current feels a force
匀强磁场|yúnqiáng cíchǎng|균일한 자기장|uniform magnetic field|a magnetic field that is the same at every point
磁感应强度|cígǎnyìng qiángdù|자속 밀도(B)|magnetic flux density|the strength of a magnetic field, measured in tesla
磁通量|cítōngliàng|자속(Φ)|magnetic flux|the field strength multiplied by the area it passes through
安培力|ānpéilì|앙페르 힘|Ampere force|the force of a magnetic field on a current
洛伦兹力|luòlúnzīlì|로런츠 힘|Lorentz force|the force of a magnetic field on a moving charge
线圈|xiànquān|코일|coil|a wire wound into loops
电磁感应|diàncí gǎnyìng|전자기 유도|electromagnetic induction|producing a voltage by changing the magnetic flux
感应电流|gǎnyìng diànliú|유도 전류|induced current|the current produced by changing magnetic flux
感应电动势|gǎnyìng diàndòngshì|유도 기전력|induced EMF|the voltage produced by changing magnetic flux
楞次定律|léngcì dìnglǜ|렌츠의 법칙|Lenz's law|the rule that an induced current opposes the change that causes it
金属导轨|jīnshǔ dǎoguǐ|금속 레일|metal rail|a metal bar along which a rod can slide
#열과 기체
理想气体|lǐxiǎng qìtǐ|이상기체|ideal gas|a model gas whose particles do not attract each other
压强|yāqiáng|압력|pressure|the force on each unit of area
体积|tǐjī|부피|volume|the amount of space something takes up
等温|děngwēn|등온|isothermal|at constant temperature
等压|děngyā|등압|isobaric|at constant pressure
等容|děngróng|등적(부피 일정)|isochoric|at constant volume
内能|nèinéng|내부 에너지|internal energy|the total energy of the particles in a substance
热量|rèliàng|열량|heat|energy that passes from a hot object to a cold one
热力学温度|rèlìxué wēndù|절대 온도|absolute temperature|temperature measured in kelvin
熔点|róngdiǎn|녹는점|melting point|the temperature at which a solid becomes liquid
沸点|fèidiǎn|끓는점|boiling point|the temperature at which a liquid boils
熔化|rónghuà|융해(녹음)|melting|changing from solid to liquid
凝固|nínggù|응고|solidification|changing from liquid to solid
汽化|qìhuà|기화|vaporization|changing from liquid to gas
液化|yèhuà|액화|liquefaction|changing from gas to liquid
升华|shēnghuá|승화|sublimation|changing directly from solid to gas
凝华|nínghuá|증착(기체→고체)|deposition|changing directly from gas to solid
#빛
光线|guāngxiàn|광선|light ray|a line that shows the path of light
入射角|rùshèjiǎo|입사각|angle of incidence|the angle between the incoming ray and the normal
反射角|fǎnshèjiǎo|반사각|angle of reflection|the angle between the reflected ray and the normal
折射角|zhéshèjiǎo|굴절각|angle of refraction|the angle between the refracted ray and the normal
法线|fǎxiàn|법선|normal line|the line at right angles to a surface
反射|fǎnshè|반사|reflection|the bouncing back of light from a surface
折射|zhéshè|굴절|refraction|the bending of light as it enters another medium
折射率|zhéshèlǜ|굴절률|refractive index|the number that shows how much a medium bends light
光密介质|guāngmì jièzhì|(광학적으로) 밀한 매질|optically denser medium|the medium with the larger refractive index
光疏介质|guāngshū jièzhì|(광학적으로) 소한 매질|optically rarer medium|the medium with the smaller refractive index
全反射|quánfǎnshè|전반사|total internal reflection|the reflection of all the light back into the denser medium
临界角|línjièjiǎo|임계각|critical angle|the smallest angle of incidence for total internal reflection
平面镜|píngmiànjìng|평면거울|plane mirror|a flat mirror
透镜|tòujìng|렌즈|lens|a curved piece of glass that bends light
凸透镜|tūtòujìng|볼록 렌즈|convex lens|a lens that is thicker in the middle
凹透镜|āotòujìng|오목 렌즈|concave lens|a lens that is thinner in the middle
#문제에 나오는 표현
由静止开始|yóu jìngzhǐ kāishǐ|정지에서 출발하여|from rest|beginning with zero speed
水平抛出|shuǐpíng pāochū|수평으로 던지다|thrown horizontally|given a sideways starting velocity
竖直上抛|shùzhí shàngpāo|연직 위로 던지다|thrown vertically upward|given a starting velocity straight up
不计空气阻力|bùjì kōngqì zǔlì|공기 저항을 무시하다|ignoring air resistance|taking gravity as the only force
视为质点|shìwéi zhìdiǎn|질점으로 보다|be treated as a particle|be considered to have no size
力的三要素|lì de sān yàosù|힘의 3요소|three elements of a force|its magnitude, direction and point of application
一次全振动|yīcì quánzhèndòng|한 번의 완전한 진동|one full oscillation|one complete movement there and back
等量异种电荷|děngliàng yìzhǒng diànhè|크기가 같고 부호가 다른 전하|equal but opposite charges|a positive and a negative charge of the same size
匝数|zāshù|감은 수|number of turns|how many times a wire is wound
电能|diànnéng|전기 에너지|electrical energy|energy carried by an electric current
特斯拉|tèsīlā|테슬라(T)|tesla|the unit of magnetic flux density
韦伯|wéibó|웨버(Wb)|weber|the unit of magnetic flux
焦耳|jiāo'ěr|줄(J)|joule|the unit of energy and work
瓦特|wǎtè|와트(W)|watt|the unit of power
@chem 화학
#물질의 분류와 변화
物理变化|wùlǐ biànhuà|물리 변화|physical change|a change that makes no new substance
化学变化|huàxué biànhuà|화학 변화|chemical change|a change that makes a new substance
化学性质|huàxué xìngzhì|화학적 성질|chemical property|a property shown when a substance reacts
纯净物|chúnjìngwù|순물질|pure substance|matter made of only one substance
混合物|hùnhéwù|혼합물|mixture|matter made of two or more substances not chemically joined
单质|dānzhì|홑원소 물질|elementary substance|a pure substance made of only one element
化合物|huàhéwù|화합물|compound|a pure substance made of two or more elements
氧化物|yǎnghuàwù|산화물|oxide|a compound of oxygen with one other element
酸|suān|산|acid|a substance that gives H⁺ in water
碱|jiǎn|염기|base|a substance that gives OH⁻ in water
盐|yán|염|salt|a compound formed when an acid reacts with a base
同素异形体|tóngsù yìxíngtǐ|동소체|allotrope|one of the different forms of the same element
溶液|róngyè|용액|solution|a mixture in which one substance is dissolved in another
溶剂|róngjì|용매|solvent|the liquid that dissolves another substance
溶质|róngzhì|용질|solute|the substance that is dissolved
乳浊液|rǔzhuóyè|유탁액|emulsion|tiny drops of one liquid spread through another
悬浊液|xuánzhuóyè|현탁액|suspension|small solid particles spread through a liquid
金属|jīnshǔ|금속|metal|a shiny material that conducts electricity
挥发|huīfā|휘발하다|evaporate easily|to turn into gas at room temperature
生锈|shēngxiù|녹슬다|rust|to form a red-brown layer on iron
燃烧|ránshāo|연소하다|burn|to react with oxygen giving heat and light
#원자와 결합
原子|yuánzǐ|원자|atom|the smallest part of an element
分子|fēnzǐ|분자|molecule|a group of atoms joined together
离子|lízǐ|이온|ion|an atom or group of atoms with a charge
质子|zhìzǐ|양성자|proton|a positive particle in the nucleus
中子|zhōngzǐ|중성자|neutron|a particle in the nucleus with no charge
电子|diànzǐ|전자|electron|a negative particle outside the nucleus
原子序数|yuánzǐ xùshù|원자 번호|atomic number|the number of protons in an atom
质量数|zhìliàngshù|질량수|mass number|the number of protons and neutrons together
同位素|tóngwèisù|동위원소|isotope|an atom of the same element with a different number of neutrons
元素周期表|yuánsù zhōuqībiǎo|주기율표|periodic table|the chart of all the elements in order
原子半径|yuánzǐ bànjìng|원자 반지름|atomic radius|the size of an atom
电子排布|diànzǐ páibù|전자 배치|electron configuration|the way electrons are arranged in shells
最外层电子|zuìwàicéng diànzǐ|가장 바깥 전자|outermost electron|an electron in the shell farthest from the nucleus
短周期元素|duǎnzhōuqī yuánsù|단주기 원소|short-period element|an element in the first three periods
离子键|lízǐjiàn|이온 결합|ionic bond|the attraction between positive and negative ions
共价键|gòngjiàjiàn|공유 결합|covalent bond|a bond made by sharing electrons
化合价|huàhéjià|산화수(원자가)|oxidation number|the charge an atom is counted as having in a compound
化学式|huàxuéshì|화학식|chemical formula|the symbols that show what a substance is made of
#반응과 산화 환원
化合反应|huàhé fǎnyìng|화합 반응|combination reaction|a reaction in which two substances form one
分解反应|fēnjiě fǎnyìng|분해 반응|decomposition reaction|a reaction in which one substance breaks into several
置换反应|zhìhuàn fǎnyìng|치환 반응(홑원소)|displacement reaction|a reaction in which one element takes the place of another
复分解反应|fùfēnjiě fǎnyìng|복분해 반응|double displacement reaction|a reaction in which two compounds exchange parts
中和反应|zhōnghé fǎnyìng|중화 반응|neutralization reaction|the reaction of an acid with a base
氧化还原反应|yǎnghuà huányuán fǎnyìng|산화 환원 반응|redox reaction|a reaction in which electrons are transferred
氧化|yǎnghuà|산화|oxidation|the loss of electrons
还原|huányuán|환원|reduction|the gain of electrons
氧化剂|yǎnghuàjì|산화제|oxidizing agent|the substance that gains electrons
还原剂|huányuánjì|환원제|reducing agent|the substance that loses electrons
反应物|fǎnyìngwù|반응물|reactant|a substance at the start of a reaction
生成物|shēngchéngwù|생성물|product of a reaction|a substance made by a reaction
催化剂|cuīhuàjì|촉매|catalyst|a substance that speeds up a reaction without being used up
可逆反应|kěnì fǎnyìng|가역 반응|reversible reaction|a reaction that can go in both directions
反应速率|fǎnyìng sùlǜ|반응 속도|reaction rate|how fast a reaction goes
化学平衡|huàxué pínghéng|화학 평형|chemical equilibrium|the state in which forward and reverse rates are equal
平衡移动|pínghéng yídòng|평형 이동|equilibrium shift|a change in the balance of a reversible reaction
正反应|zhèngfǎnyìng|정반응|forward reaction|the reaction from left to right
逆反应|nìfǎnyìng|역반응|reverse reaction|the reaction from right to left
吸热|xīrè|흡열|endothermic|taking in heat
放热|fàngrè|발열|exothermic|giving out heat
#용액과 화학 계산
电解质|diànjiězhì|전해질|electrolyte|a compound that conducts electricity when dissolved or melted
非电解质|fēidiànjiězhì|비전해질|non-electrolyte|a compound that does not conduct electricity when dissolved
水溶液|shuǐróngyè|수용액|aqueous solution|a solution in water
酸性|suānxìng|산성|acidic|having a pH below 7
碱性|jiǎnxìng|염기성|alkaline|having a pH above 7
中性|zhōngxìng|중성|neutral|neither acidic nor alkaline
酚酞|fēntài|페놀프탈레인|phenolphthalein|an indicator that turns red in alkaline solution
石蕊|shíruǐ|리트머스|litmus|an indicator that is red in acid and blue in alkali
大量共存|dàliàng gòngcún|대량으로 공존하다|coexist in large amounts|to stay together in solution without reacting
物质的量|wùzhì de liàng|물질의 양(몰수)|amount of substance|the quantity of particles, measured in moles
摩尔质量|mó'ěr zhìliàng|몰 질량|molar mass|the mass of one mole
相对原子质量|xiāngduì yuánzǐ zhìliàng|상대 원자 질량|relative atomic mass|the mass of an atom compared with 1/12 of carbon-12
物质的量浓度|wùzhì de liàng nóngdù|몰 농도|molar concentration|the moles of solute in one litre of solution
浓度|nóngdù|농도|concentration|how much solute there is in a solution
质量分数|zhìliàng fēnshù|질량 분율|mass fraction|the mass of one part divided by the total mass
标准状况|biāozhǔn zhuàngkuàng|표준 상태|STP|0 °C and 101 kPa, where one mole of gas takes up 22.4 L
饱和溶液|bǎohé róngyè|포화 용액|saturated solution|a solution that cannot dissolve any more solute
溶解度|róngjiědù|용해도|solubility|the greatest mass that dissolves in 100 g of solvent
过量|guòliàng|과량의|excess|more than is needed
浓硫酸|nóngliúsuān|진한 황산|concentrated sulfuric acid|sulfuric acid containing very little water
稀盐酸|xīyánsuān|묽은 염산|dilute hydrochloric acid|hydrochloric acid containing a lot of water
稀硫酸|xīliúsuān|묽은 황산|dilute sulfuric acid|sulfuric acid containing a lot of water
#실험 기구와 조작
试管|shìguǎn|시험관|test tube|a small glass tube closed at one end
烧杯|shāobēi|비커|beaker|a wide glass container with a lip
量筒|liángtǒng|눈금 실린더|measuring cylinder|a tall tube for measuring liquid
天平|tiānpíng|저울|balance|an instrument for measuring mass
酒精灯|jiǔjīngdēng|알코올램프|alcohol lamp|a small lamp used for heating
漏斗|lòudǒu|깔때기|funnel|a cone for pouring liquid through a narrow opening
分液漏斗|fēnyè lòudǒu|분별 깔때기|separating funnel|a funnel with a tap that separates two liquids
容量瓶|róngliàngpíng|부피 플라스크|volumetric flask|a flask that holds an exact volume
蒸发皿|zhēngfāmǐn|증발 접시|evaporating dish|a shallow dish in which water is boiled away
集气瓶|jíqìpíng|집기병|gas collection bottle|a bottle used to collect a gas
过滤|guòlǜ|거르다|filter|to separate a solid from a liquid with paper
蒸馏|zhēngliú|증류|distillation|separating liquids by boiling and cooling
萃取|cuìqǔ|추출|extraction|taking out a substance with another solvent
结晶|jiéjīng|결정화|crystallization|the forming of solid crystals from a solution
沉淀|chéndiàn|침전|precipitate|a solid that forms in a solution
溶解|róngjiě|녹이다|dissolve|to mix completely into a liquid
加热|jiārè|가열하다|heat up|to make something hotter
排水法|páishuǐfǎ|물 위 치환|water displacement|collecting a gas by pushing water out of a bottle
向上排空气法|xiàngshàng páikōngqìfǎ|위쪽 공기 치환(무거운 기체)|upward displacement of air|a way to collect a gas that is heavier than air
向下排空气法|xiàngxià páikōngqìfǎ|아래쪽 공기 치환(가벼운 기체)|downward displacement of air|a way to collect a gas that is lighter than air
焰色反应|yànsè fǎnyìng|불꽃 반응|flame test|finding a metal from the color of its flame
漂白性|piǎobáixìng|표백 작용|bleaching property|the power to remove color
脱水性|tuōshuǐxìng|탈수성|dehydrating property|the power to take water out of a compound
吸水性|xīshuǐxìng|흡습성|hygroscopic property|the power to absorb water from the air
钝化|dùnhuà|부동태가 되다|passivate|to form a thin protective layer on a metal
杂质|zázhì|불순물|impurity|a small amount of an unwanted substance
干燥|gānzào|건조시키다|dry|to remove water
#자주 나오는 물질
氢气|qīngqì|수소|hydrogen|the lightest gas, H₂
氧气|yǎngqì|산소|oxygen|the gas we need to breathe, O₂
氮气|dànqì|질소|nitrogen|the gas that makes up most of the air, N₂
氯气|lǜqì|염소|chlorine|a poisonous yellow-green gas, Cl₂
氨气|ānqì|암모니아|ammonia|a gas with a sharp smell that is alkaline in water, NH₃
二氧化碳|èryǎnghuàtàn|이산화 탄소|carbon dioxide|the gas that turns limewater cloudy, CO₂
一氧化碳|yīyǎnghuàtàn|일산화 탄소|carbon monoxide|a poisonous gas formed when carbon burns with little oxygen, CO
二氧化硫|èryǎnghuàliú|이산화 황|sulfur dioxide|a gas with a sharp smell that causes acid rain, SO₂
盐酸|yánsuān|염산|hydrochloric acid|a strong acid, HCl in water
硫酸|liúsuān|황산|sulfuric acid|a strong acid, H₂SO₄
硝酸|xiāosuān|질산|nitric acid|a strong acid that also oxidizes, HNO₃
氢氧化钠|qīngyǎnghuànà|수산화 나트륨|sodium hydroxide|a strong base, NaOH
氯化钠|lǜhuànà|염화 나트륨|sodium chloride|table salt, NaCl
碳酸钠|tànsuānnà|탄산 나트륨|sodium carbonate|washing soda, Na₂CO₃
碳酸氢钠|tànsuānqīngnà|탄산수소 나트륨|sodium bicarbonate|baking soda, NaHCO₃
碳酸钙|tànsuāngài|탄산 칼슘|calcium carbonate|the main part of limestone, CaCO₃
高锰酸钾|gāoměngsuānjiǎ|과망가니즈산 칼륨|potassium permanganate|a purple oxidizing agent, KMnO₄
二氧化锰|èryǎnghuàměng|이산화 망가니즈|manganese dioxide|a black solid used as a catalyst, MnO₂
硝酸银|xiāosuānyín|질산 은|silver nitrate|the salt used to test for chloride ions, AgNO₃
次氯酸钠|cìlǜsuānnà|차아염소산 나트륨|sodium hypochlorite|the bleaching salt in household bleach, NaClO
石灰水|shíhuīshuǐ|석회수|limewater|a solution of Ca(OH)₂ used to test for CO₂
干冰|gānbīng|드라이아이스|dry ice|solid carbon dioxide
石墨|shímò|흑연|graphite|a soft black form of carbon
金刚石|jīngāngshí|다이아몬드|diamond|the hardest form of carbon
铁|tiě|철|iron|a common metal that rusts, Fe
铜|tóng|구리|copper|a red-brown metal used in wires, Cu
#유기화학과 전기화학
有机化合物|yǒujī huàhéwù|유기 화합물|organic compound|a compound that contains carbon
甲烷|jiǎwán|메테인|methane|the simplest hydrocarbon, CH₄
乙烷|yǐwán|에테인|ethane|an alkane with two carbon atoms, C₂H₆
乙烯|yǐxī|에텐(에틸렌)|ethene|a hydrocarbon with one double bond, C₂H₄
乙炔|yǐquē|에타인(아세틸렌)|ethyne|a hydrocarbon with one triple bond, C₂H₂
丙烷|bǐngwán|프로페인|propane|an alkane with three carbon atoms, C₃H₈
丙烯|bǐngxī|프로펜|propene|an alkene with three carbon atoms, C₃H₆
苯|běn|벤젠|benzene|a ring of six carbon atoms, C₆H₆
甲苯|jiǎběn|톨루엔|toluene|a benzene ring with a methyl group
乙醇|yǐchún|에탄올|ethanol|the alcohol in drinks, C₂H₅OH
乙醛|yǐquán|아세트알데하이드|ethanal|an aldehyde with two carbon atoms, CH₃CHO
乙酸|yǐsuān|아세트산|acetic acid|the acid in vinegar, CH₃COOH
乙酸乙酯|yǐsuān yǐzhǐ|아세트산 에틸|ethyl acetate|a sweet-smelling ester of ethanol and acetic acid
葡萄糖|pútáotáng|포도당|glucose|the simple sugar used by the body for energy
官能团|guānnéngtuán|작용기|functional group|the part of an organic molecule that decides its reactions
结构简式|jiégòu jiǎnshì|간단한 구조식|condensed structural formula|a short way of writing the structure of a molecule
同分异构体|tóngfēn yìgòutǐ|이성질체|isomer|a compound with the same formula but a different structure
同系物|tóngxìwù|동족체|homolog|a compound that differs by CH₂ units in the same family
取代反应|qǔdài fǎnyìng|치환 반응(유기)|substitution reaction|a reaction in which one atom in a molecule is replaced
加成反应|jiāchéng fǎnyìng|첨가 반응|addition reaction|a reaction in which atoms are added to a double or triple bond
酯化反应|zhǐhuà fǎnyìng|에스터화 반응|esterification|the reaction of an acid with an alcohol to form an ester
银镜反应|yínjìng fǎnyìng|은거울 반응|silver-mirror reaction|the test for an aldehyde that leaves a layer of silver
原电池|yuándiànchí|화학 전지|galvanic cell|a device that turns chemical energy into electricity
电解|diànjiě|전기 분해|electrolysis|using electricity to make a chemical change
阴极|yīnjí|음극(환원, 전기 분해)|cathode|the electrode where reduction happens
阳极|yángjí|양극(산화, 전기 분해)|anode|the electrode where oxidation happens
正极|zhèngjí|(전지의) 양극|positive electrode|the electrode of a cell where electrons arrive
负极|fùjí|(전지의) 음극|negative electrode|the electrode of a cell where electrons leave
电极|diànjí|전극|electrode|a conductor through which current enters or leaves
#문제에 나오는 표현
白色沉淀|báisè chéndiàn|흰색 침전|white precipitate|a white solid that forms in a solution
黄绿色气体|huánglǜsè qìtǐ|황록색 기체|yellow-green gas|the color by which chlorine is known
饱和食盐水|bǎohé shíyánshuǐ|포화 소금물|saturated brine|water holding as much salt as it can
惰性电极|duòxìng diànjí|비활성 전극|inert electrode|an electrode that does not take part in the reaction
完全燃烧|wánquán ránshāo|완전 연소|burn completely|to react with enough oxygen until nothing is left
强氧化性|qiáng yǎnghuàxìng|강한 산화성|strong oxidizing property|a strong power to take electrons
氨水|ānshuǐ|암모니아수|aqueous ammonia|a weak base made by dissolving NH₃ in water
氯酸钾|lǜsuānjiǎ|염소산 칼륨|potassium chlorate|a salt that gives oxygen when heated, KClO₃
亚硝酸钠|yàxiāosuānnà|아질산 나트륨|sodium nitrite|the salt NaNO₂, not to be confused with NaNO₃
高氯酸钠|gāolǜsuānnà|과염소산 나트륨|sodium perchlorate|the salt NaClO₄
石油|shíyóu|석유|petroleum|a natural mixture of liquid hydrocarbons
水蒸气|shuǐzhēngqì|수증기|water vapor|water in the form of a gas
析出|xīchū|석출되다|separate out|to come out of a solution as a solid
提纯|tíchún|정제하다|purify|to remove unwanted substances
褪色|tuìsè|색이 바래다|fade|to lose color
无色|wúsè|무색|colorless|having no color
@exam 시험 공통어
#문제에서 묻는 말
下列|xiàliè|다음(의)|following|coming next in the list
正确|zhèngquè|옳다|correct|right, without mistakes
错误|cuòwù|틀리다|incorrect|wrong, not true
选项|xuǎnxiàng|보기(선택지)|option|one of the choices in a question
说法|shuōfǎ|설명, 말|statement|something that is said or written as a fact
表示|biǎoshì|나타내다|represent|to stand for something
属于|shǔyú|~에 속하다|belong to|to be a member of a group
已知|yǐzhī|~가 주어졌을 때|given that|used to introduce a known fact
若|ruò|만약 ~이면|if|on the condition that
则|zé|그러면 ~이다|then|as a result
设|shè|~라 하자|let|used to give a name or value to something
求|qiú|구하다|find|to work out the value
分别为|fēnbié wéi|각각 ~이다|respectively|in the same order as the things already named
可能|kěnéng|~일 수 있다|possible|able to happen or be true
一定|yīdìng|반드시|must|certain to be true
如图所示|rútú suǒshì|그림과 같이|as shown in the figure|used to point to the picture of the question
无法确定|wúfǎ quèdìng|정할 수 없다|cannot be determined|impossible to find from the information given
不计|bùjì|무시하다|ignore|to leave something out of account
判断|pànduàn|판단하다|judge|to decide after thinking
符合|fúhé|~에 맞다|satisfy|to meet a condition
满足|mǎnzú|(조건을) 만족하다|meet a condition|to agree with what is required
#변화와 비교
增大|zēngdà|커지다|increase|to become larger
减小|jiǎnxiǎo|작아지다|decrease|to become smaller
不变|bùbiàn|변하지 않다|remain unchanged|to stay the same
保持|bǎochí|유지하다|keep|to continue in the same state
升高|shēnggāo|높아지다|rise|to go to a higher level
降低|jiàngdī|낮아지다|lower|to go or bring to a lower level
加快|jiākuài|빨라지다|speed up|to become faster
减慢|jiǎnmàn|느려지다|slow down|to become slower
相等|xiāngděng|서로 같다|equal|the same in size or value
相同|xiāngtóng|같다|identical|exactly the same
相反|xiāngfǎn|반대되다|opposite|completely different in direction or meaning
成正比|chéng zhèngbǐ|정비례하다|directly proportional|increasing at the same rate as another quantity
成反比|chéng fǎnbǐ|반비례하다|inversely proportional|decreasing as another quantity increases
比值|bǐzhí|비의 값|ratio|one quantity divided by another
大小|dàxiǎo|크기|magnitude|the size of a quantity
方向|fāngxiàng|방향|direction|the way something points or moves
逐渐|zhújiàn|점점|gradually|slowly, step by step
达到|dádào|도달하다|reach|to arrive at a level
#자료와 실험
实验|shíyàn|실험|experiment|a test done to find something out
现象|xiànxiàng|현상|phenomenon|something that can be seen to happen
结论|jiélùn|결론|conclusion|what you decide after looking at the facts
条件|tiáojiàn|조건|condition|something that must be true first
范围|fànwéi|범위|scope|the limits within which something lies
规律|guīlǜ|규칙성|regular pattern|the way in which something always happens
性质|xìngzhì|성질|property|a quality that a thing has
特征|tèzhēng|특징|characteristic|a typical quality
误差|wùchā|오차|error|the difference between a measured value and the true value
测量|cèliáng|측정하다|measure|to find the size or amount
观察|guānchá|관찰하다|observe|to watch carefully
刻度|kèdù|눈금|scale mark|a line on an instrument that shows an amount
数据|shùjù|데이터|data|facts or numbers collected for study
图表|túbiǎo|도표|chart|information shown as a picture or table
横轴|héngzhóu|가로축|horizontal axis|the line along the bottom of a graph
纵轴|zòngzhóu|세로축|vertical axis|the line up the side of a graph
曲线|qūxiàn|곡선|curve|a line that bends
趋势|qūshì|추세|trend|the general direction of change
器材|qìcái|기구|apparatus|the tools used in an experiment
装置|zhuāngzhì|장치|device|a set of equipment made for one purpose
材料|cáiliào|재료|material|what something is made from
成分|chéngfèn|성분|component|one of the parts of a mixture
产生|chǎnshēng|생기다|produce|to make something happen or exist
作用|zuòyòng|작용|effect|what something does to another thing
影响|yǐngxiǎng|영향을 주다|affect|to cause a change in something
充分|chōngfèn|충분히|sufficient|as much as is needed
@chn 중국어 일반 어휘
#이과 낱말 더 보기 1
公式|gōngshì|공식|formula|
射线|shèxiàn|반직선|ray|
平角|píngjiǎo|평각|straight angle|
圆形|yuánxíng|원|circle|
立方体|lìfāngtǐ|정육면체|cube|
单调|dāndiào|단조|monotonic|
递增|dìzēng|증가|to increase step by step|
递减|dìjiǎn|감소|to decrease step by step|
积分|jīfēn|적분|integral|
必然|bìrán|반드시|inevitable|
运动|yùndòng|운동|motion|
匀速|yúnsù|등속|constant speed|
重量|zhòngliàng|무게|weight|
势能|shìnéng|퍼텐셜 에너지|potential energy|
热传递|rèchuándì|열전달|heat transfer|
导热性|dǎorèxìng|열전도성|thermal conductivity|
蒸发|zhēngfā|증발|to evaporate|
漫反射|mànfǎnshè|난반사|diffuse reflection|
成像|chéngxiàng|상이 맺힘|image formation|
断路|duànlù|회로가 끊어짐|open circuit|
振动|zhèndòng|진동|to vibrate · vibration|
音调|yīndiào|음높이|pitch|
响度|xiǎngdù|소리의 크기|loudness|
音色|yīnsè|음색|timbre|
回声|huíshēng|메아리|echo|
真空|zhēnkōng|진공|vacuum|
摩尔|mó'ěr|몰|mole|
固体|gùtǐ|고체|solid|
液体|yètǐ|액체|liquid|
气体|qìtǐ|기체|gas|
饱和|bǎohé|포화|saturated|
化合|huàhé|화합|combination|
分解|fēnjiě|분해|to decompose · to break down|
置换|zhìhuàn|치환|displacement|
复分解|fùfēnjiě|복분해(이중 치환)|double displacement|
中和|zhōnghé|중화|neutralization|
碳|tàn|탄소|carbon|
#이과 낱말 더 보기 2
硫|liú|황|sulfur|
滤纸|lǜzhǐ|거름종이|filter paper|
玻璃棒|bōlibàng|유리 막대|glass rod|
称量|chēngliáng|무게를 달다|to weigh|
收集|shōují|모으다|to collect · to gather|
检验|jiǎnyàn|검사하다|to inspect · to test|
圆周|yuánzhōu|원둘레|circumference|
氧化数|yǎnghuàshù|산화수|oxidation number|
托盘天平|tuōpán tiānpíng|윗접시저울|pan balance|
坩埚|gānguō|도가니|crucible|
合外力|héwàilì|합력|net force|
入射|rùshè|입사하다|to strike a surface (light)|
散射|sǎnshè|산란하다|to scatter|
木块|mùkuài|나무토막|wooden block|
顶端|dǐngduān|꼭대기|top end|
底端|dǐduān|맨 아래|bottom end|
闭合|bìhé|(회로를) 닫다|to close (a circuit)|
支路|zhīlù|갈래 회로|branch of a circuit|
接线柱|jiēxiànzhù|단자|terminal|
光能|guāngnéng|빛 에너지|light energy|
带电粒子|dàidiàn lìzǐ|전기를 띤 입자|charged particle|
传声|chuánshēng|소리를 전하다|to carry sound|
正比例|zhèngbǐlì|정비례|direct proportion|
内角|nèijiǎo|내각|interior angle|
垂心|chuíxīn|수심|orthocenter|
碳酸|tànsuān|탄산|carbonic acid|
食盐|shíyán|소금|table salt|
粗盐|cūyán|정제하지 않은 소금|crude salt|
蔗糖|zhètáng|설탕|sucrose|
滤液|lǜyè|거른 액체|filtrate|
序数|xùshù|순서 수|ordinal number|
折断|zhéduàn|부러뜨리다|to snap off|
空心|kōngxīn|속이 비다|hollow|
指针|zhǐzhēn|바늘|pointer|
人工降雨|réngōng jiàngyǔ|인공 강우|artificial rain|
制冷|zhìlěng|차게 하다|to cool, refrigerate|
#문과 핵심 단어 1
体现|tǐxiàn|구현하다·드러내다|to embody · to reflect|
反映|fǎnyìng|반영하다|to reflect|
表明|biǎomíng|분명히 밝히다|to indicate · to show|
证明|zhèngmíng|증명하다|to prove · to confirm|
强调|qiángdiào|강조하다|to emphasize · to stress|
突出|tūchū|두드러지게 하다|to highlight · to emphasize|
促进|cùjìn|촉진하다|to promote · to facilitate|
推动|tuīdòng|추진하다|to promote · to push forward|
维护|wéihù|지키다|to maintain · to preserve|
保障|bǎozhàng|보장하다|to guarantee · guarantee|
应对|yìngduì|대응하다|to deal with · to respond to|
适应|shìyìng|적응하다|to adapt · to adjust|
调整|tiáozhěng|조정하다|to adjust · to regulate|
转变|zhuǎnbiàn|바꾸다|to change · to transform|
创新|chuàngxīn|혁신하다|innovation · to innovate|
承担|chéngdān|맡다|to undertake · to assume|
监督|jiāndū|감독하다|to supervise · to oversee|
追求|zhuīqiú|추구하다|to pursue · to seek|
引起|yǐnqǐ|일으키다|to cause · to trigger|
流露|liúlù|드러나다|to reveal · to show|
遵循|zūnxún|따르다|to follow · to abide by|
珍惜|zhēnxī|아끼다|to cherish · to treasure|
重视|zhòngshì|중시하다|to value · to attach importance to|
忽视|hūshì|소홀히 하다|to ignore · to neglect|
怀疑|huáiyí|의심하다|to doubt · to suspect|
导致|dǎozhì|(나쁜 결과를) 낳다|to cause · to lead to|
态度|tàidu|태도|attitude · manner|
原则|yuánzé|원칙|principle · rule|
标准|biāozhǔn|기준|standard · criterion|
道德|dàodé|도덕|morality · ethics|
传统|chuántǒng|전통|tradition · traditional|
意义|yìyì|의의|meaning · significance|
价值|jiàzhí|가치|value · worth|
优势|yōushì|장점·우위|advantage · superiority|
特色|tèsè|특색|characteristic · distinctive feature|
利益|lìyì|이익|interest · benefit|
概念|gàiniàn|개념|concept · idea|
理论|lǐlùn|이론|theory · to argue|
逻辑|luójí|논리|logic|
背景|bèijǐng|배경|background · context|
前提|qiántí|전제|premise · prerequisite|
关键|guānjiàn|관건|key · crucial point|
个体|gètǐ|개인·개체|individual · individual entity|
群体|qúntǐ|집단|group · community|
资源|zīyuán|자원|resources · natural resources|
隐私|yǐnsī|사생활|privacy|
显著|xiǎnzhù|뚜렷하다|significant · remarkable|
#문과 핵심 단어 2
有限|yǒuxiàn|한계가 있다|limited|
客观|kèguān|객관적이다|objective · unbiased|
主观|zhǔguān|주관적이다|subjective · based on personal opinion|
全面|quánmiàn|전면적이다|comprehensive · all-around|
深刻|shēnkè|깊다|profound · deep|
普遍|pǔbiàn|보편적이다|common · widespread|
特殊|tèshū|특수하다|special · particular|
偶然|ǒurán|우연하다|accidental|
直接|zhíjiē|직접적이다|direct · immediate|
迅速|xùnsù|신속하다|rapid · swift|
居然|jūrán|뜻밖에|unexpectedly · to one's surprise|
始终|shǐzhōng|처음부터 끝까지|from beginning to end · always|
毕竟|bìjìng|결국은|after all · in the end|
往往|wǎngwǎng|흔히|often · frequently|
顿时|dùnshí|곧바로|immediately · at once|
一味|yíwèi|덮어놓고|blindly · solely|
文学|wénxué|문학|literature|
鉴赏|jiànshǎng|감상|appreciation|
作者|zuòzhě|지은이|author · writer|
诗歌|shīgē|시|poetry · poem|
小说|xiǎoshuō|소설|novel · fiction|
修辞|xiūcí|수사법|rhetoric|
哲学|zhéxué|철학|philosophy|
思想|sīxiǎng|사상|thought · idea|
儒家|Rújiā|유가|Confucianism|
伦理|lúnlǐ|윤리|ethics · moral principles|
法律|fǎlǜ|법률|law · legal system|
法规|fǎguī|법규|regulations · rules|
权利|quánlì|권리|right|
义务|yìwù|의무|duty|
宪法|xiànfǎ|헌법|constitution|
公民|gōngmín|국민|citizen|
教育|jiàoyù|교육|to educate · to teach|
品德|pǐndé|품성|moral character · ethics|
培养|péiyǎng|기르다|to cultivate · to train|
素养|sùyǎng|소양|accomplishment · literacy|
历史|lìshǐ|역사|history|
朝代|cháodài|왕조|dynasty · historical period|
文明|wénmíng|문명|civilization · civilized|
遗产|yíchǎn|유산|heritage · legacy|
戏曲|xìqǔ|전통극|Chinese opera · traditional Chinese theater|
旋律|xuánlǜ|선율|melody · tune|
社会结构|shèhuì jiégòu|사회 구조|social structure|
经济全球化|jīngjì quánqiúhuà|경제 세계화|economic globalization|
媒体|méitǐ|매체|media|
传播|chuánbō|전파·확산|to disseminate · to spread|
#독해에 나오는 단어 1
根据|gēnjù|~에 따라|according to · basis|
说明|shuōmíng|설명하다|to explain · to illustrate|
描述|miáoshù|묘사하다|to describe · to depict|
总结|zǒngjié|정리하다|to summarize · to conclude|
意义不同|yìyì bùtóng|뜻이 다르다|different in meaning|
表格|biǎogé|표|form · table|
数值|shùzhí|수치|numerical value|
上升|shàngshēng|오르다|to rise · to go up|
下降|xiàjiàng|내리다|to decrease · to drop|
平稳|píngwěn|일정하다|stable · steady|
精度|jīngdù|정밀도|accuracy · precision|
转化|zhuǎnhuà|바뀌다|to transform · to convert|
消耗|xiāohào|소모하다|to consume · to use up|
共轭|gòng'è|켤레|conjugate|
照射|zhàoshè|비추다|to shine · to irradiate|
弹性|tánxìng|탄성|flexibility · elasticity|
物体|wùtǐ|물체|object · physical body|
物质|wùzhì|물질|material · substance|
距离|jùlí|거리|to be distant from · distance|
长度|chángdù|길이|length|
高度|gāodù|높이|height · altitude|
位置|wèizhì|위치|position · location|
水平|shuǐpíng|수평, 수준|horizontal, level|
行驶|xíngshǐ|(차가) 달리다|to travel (vehicles)|
移动|yídòng|이동하다|to move · to shift|
转动|zhuàndòng|회전하다|to rotate · to turn|
转移|zhuǎnyí|옮기다|to transfer · to shift|
自由|zìyóu|자유롭다|free|
下落|xiàluò|떨어지다|to fall|
落地|luòdì|땅에 떨어지다|to hit the ground|
滑下|huáxià|미끄러져 내려오다|to slide down|
滑行|huáxíng|미끄러져 가다|to slide · to taxi|
悬挂|xuánguà|매달다|to hang · to suspend|
漂浮|piāofú|떠 있다|to float · to drift on water|
下沉|xiàchén|가라앉다|to sink|
损坏|sǔnhuài|고장 나다|to damage · to destroy|
变阻器|biànzǔqì|가변 저항기|rheostat|
电器|diànqì|전기 기구|electrical appliance · electrical device|
波动|bōdòng|파동|wave motion|
声音|shēngyīn|소리|voice · sound|
减少|jiǎnshǎo|줄다|to reduce · to decrease|
#독해에 나오는 단어 2
正比|zhèngbǐ|정비례|direct proportion|
无关|wúguān|관계가 없다|unrelated · irrelevant|
有关|yǒuguān|관계가 있다|related to · concerning|
对应|duìyìng|대응하다|corresponding · to correspond|
依次|yīcì|차례로|in order · one by one|
平均|píngjūn|평균|to average · to share equally|
统计|tǒngjì|통계|to count · to analyze statistically|
图形|túxíng|도형|graphic · figure|
定律|dìnglǜ|법칙|law · principle|
数学|shùxué|수학|mathematics · math|
物理|wùlǐ|물리|physics|
化学|huàxué|화학|chemistry|
理科|lǐkē|이과|science subjects · natural sciences|
过程|guòchéng|과정|process · course|
结果|jiéguǒ|결과|result · as a result|
原因|yuányīn|원인|reason · cause|
因素|yīnsù|요인|factor · element|
特点|tèdiǎn|특징|characteristic · feature|
属性|shǔxìng|속성|attribute · property|
固有|gùyǒu|본래부터 있는|inherent · native|
形式|xíngshì|형식|form · format|
方法|fāngfǎ|방법|method · way|
情况|qíngkuàng|상황|situation · circumstances|
组成|zǔchéng|구성하다|to form · to compose|
形成|xíngchéng|이루다|to form · to take shape|
发生|fāshēng|일어나다|to happen · to occur|
吸收|xīshōu|흡수하다|to absorb|
放出|fàngchū|내보내다|to give off|
氯化氢|lǜhuàqīng|염화 수소|hydrogen chloride|
酒精|jiǔjīng|알코올|alcohol · ethanol|
空气|kōngqì|공기|air|
除去|chúqù|제거하다|to remove|
分离|fēnlí|분리하다|to separate · to part|
气泡|qìpào|기포|bubble|
颗粒|kēlì|알갱이|particle · granule|
含量|hánliàng|함량|content|
含有|hányǒu|함유하다|to contain · to include|
适量|shìliàng|적당한 양|moderate amount · appropriate quantity|
少量|shǎoliàng|적은 양|small amount · little|
外层|wàicéng|바깥층|outer layer|
药品|yàopǐn|약품|medicine · pharmaceutical|
#독해에 나오는 단어 3
容器|róngqì|그릇, 용기|container · vessel|
玻璃|bōli|유리|glass|
碱石灰|jiǎnshíhuī|소다 석회|soda lime|
试纸|shìzhǐ|시험지|test paper|
常温|chángwēn|상온|room temperature · normal temperature|
互相|hùxiāng|서로|each other · mutually|
之间|zhījiān|사이|between · among|
其中|qízhōng|그중|among · in which|
其他|qítā|다른|other · else|
其次|qícì|그다음|secondly · next|
首先|shǒuxiān|먼저|first · first of all|
然后|ránhòu|그런 다음|then · after that|
最后|zuìhòu|마지막으로|finally · at last|
否则|fǒuzé|그렇지 않으면|otherwise · or else|
因此|yīncǐ|그래서|therefore · thus|
随着|suízhe|~에 따라|along with · with|
通过|tōngguò|~을 통해|to achieve through · via|
利用|lìyòng|이용하다|to use · to make use of|
使用|shǐyòng|사용하다|to use · to employ|
采用|cǎiyòng|채택하다|to adopt · to use|
用于|yòngyú|~에 쓰이다|to be used for|
具有|jùyǒu|가지고 있다|to have · to possess|
表达|biǎodá|표현하다|to express|
进行|jìnxíng|진행하다|to conduct · to carry out|
提供|tígōng|제공하다|to provide · to supply|
决定|juédìng|결정하다|to decide · to determine|
改变|gǎibiàn|바꾸다|to change · to alter|
变化|biànhuà|변화|to change · to vary|
变成|biànchéng|~으로 변하다|to become · to turn into|
分为|fēnwéi|~으로 나누다|to divide into|
叫做|jiàozuò|~이라고 부르다|to be called|
连接|liánjiē|연결하다|to connect · to link|
接近|jiējìn|가까워지다|to approach · to get close to|
接触|jiēchù|닿다|to touch · to contact|
调节|tiáojié|조절하다|to adjust · to regulate|
绘制|huìzhì|그리다|to draw · to draft|
直观|zhíguān|한눈에 알 수 있다|intuitive · direct|
准确|zhǔnquè|정확하다|accurate · precise|
合适|héshì|알맞다|suitable · appropriate|
合理|hélǐ|합리적이다|reasonable · rational|
恰当|qiàdàng|알맞다|appropriate · suitable|
#독해에 나오는 단어 4
适合|shìhé|적합하다|to suit · to fit|
明显|míngxiǎn|뚜렷하다|obvious · clear|
独立|dúlì|독립적이다|to be independent · to stand alone|
限度|xiàndù|한도|limit · extent|
词语|cíyǔ|낱말|word · term|
读音|dúyīn|발음|pronunciation|
句子|jùzi|문장|sentence|
反义|fǎnyì|반대 뜻|opposite meaning|
填入|tiánrù|채워 넣다|to fill in|
规范|guīfàn|규범, 규범에 맞다|standard · specification|
本文|běnwén|이 글|this passage|
主旨|zhǔzhǐ|중심 내용|main idea|
指出|zhǐchū|가리키다|to point out · to indicate|
收获|shōuhuò|수확, 얻은 것|to gain · to harvest|
保护|bǎohù|보호하다|to protect · to safeguard|
坚持|jiānchí|꾸준히 하다|to persist · to insist on|
团结|tuánjié|단결하다|to unite · to be united|
力量|lìliàng|힘|strength · power|
温暖|wēnnuǎn|따뜻하다|warm|
知识|zhīshi|지식|knowledge · information|
帮助|bāngzhù|돕다|to help · to assist|
传递|chuándì|전하다|to pass on · to convey|
改善|gǎishàn|개선하다|to improve · to make better|
困难|kùnnan|어려움|difficult · challenging|
环境|huánjìng|환경|environment|
认真|rènzhēn|성실하다, 꼼꼼하다|serious · earnest|
整洁|zhěngjié|깔끔하다|neat · tidy|
遇到|yùdào|만나다, 부딪히다|to encounter · to meet|
努力|nǔlì|노력하다|to work hard · to strive|
遵守|zūnshǒu|지키다|to abide by · to comply with|
安静|ānjìng|조용하다|quiet · peaceful|
创造|chuàngzào|창조하다|to create · to invent|
节约|jiéyuē|절약하다|to save · to conserve|
生命|shēngmìng|생명|life|
干净|gānjìng|깨끗하다|clean · tidy|
浪费|làngfèi|낭비하다|to waste|
放弃|fàngqì|포기하다|to give up · to abandon|
成长|chéngzhǎng|성장하다|to grow · to develop|
人生|rénshēng|인생|life · lifetime|
丰富|fēngfù|풍부하다|rich · abundant|
奥秘|àomì|신비|mystery · secret|
#독해에 나오는 단어 5
修养|xiūyǎng|교양|cultivation · self-cultivation|
喜悦|xǐyuè|기쁨|joy · happiness|
按时|ànshí|제때|on time · punctually|
提醒|tíxǐng|일깨우다|to remind|
负责|fùzé|책임지다|to be responsible for · to take charge of|
欣赏|xīnshǎng|감상하다|to appreciate · to enjoy|
安排|ānpái|배치하다, 짜다|to arrange · to plan|
完成|wánchéng|완성하다|to complete · to finish|
锻炼|duànliàn|단련하다|to exercise · to work out|
克服|kèfú|극복하다|to overcome · to conquer|
宝贵|bǎoguì|귀중하다|precious · valuable|
失去|shīqù|잃다|to lose|
健康|jiànkāng|건강하다|healthy|
信任|xìnrèn|신뢰하다|to trust · to have confidence in|
随意|suíyì|마음대로|arbitrary · at will|
真诚|zhēnchéng|진실하다|sincere · genuine|
成功|chénggōng|성공하다|to succeed · successful|
挫折|cuòzhé|좌절|setback · frustration|
视野|shìyě|시야|horizon · outlook|
开阔|kāikuò|넓히다, 넓다|wide · spacious|
优秀|yōuxiù|우수하다|excellent · outstanding|
梦想|mèngxiǎng|꿈|to dream of · to aspire to|
实现|shíxiàn|실현하다|to realize · to achieve|
养成|yǎngchéng|(습관을) 기르다|to develop · to acquire|
习惯|xíguàn|습관|to be accustomed to · to be used to|
五颜六色|wǔ yán liù sè|여러 가지 색깔|colorful · variegated|
乐趣|lèqù|즐거움|pleasure · joy|
道理|dàolǐ|이치|reason · principle|
昆虫|kūnchóng|곤충|insect|
退缩|tuìsuō|움츠러들다|to retreat · to shrink back|
热情|rèqíng|열정|enthusiastic · passionate|
行为|xíngwéi|행동|behavior · conduct|
人类|rénlèi|인류|humanity · mankind|
仔细|zǐxì|꼼꼼하다|careful · meticulous|
享受|xiǎngshòu|누리다|to enjoy · to appreciate|
心灵|xīnlíng|마음|heart · soul|
经历|jīnglì|겪다, 경험|to experience · experience|
充实|chōngshí|알차다|fulfilling · substantial|
穿越|chuānyuè|넘나들다|to cross · to traverse|
时空|shíkōng|시공간|space-time|
古今中外|gǔ jīn zhōng wài|예부터 지금까지 온 세계|ancient and modern · Chinese and foreign|
#독해에 나오는 단어 6
领略|lǐnglüè|느끼고 이해하다|to appreciate · to experience|
风光|fēngguāng|풍경|scenery · landscape|
童话|tónghuà|동화|fairy tale · children's story|
想象|xiǎngxiàng|상상하다|to imagine · to picture in one's mind|
科普|kēpǔ|과학을 쉽게 알림|to popularize science · science popularization|
智慧|zhìhuì|지혜|wisdom · intelligence|
蚂蚁|mǎyǐ|개미|ant|
抱成一团|bào chéng yì tuán|한 덩어리로 뭉치다|to cling together in a ball|
牺牲|xīshēng|희생하다|to sacrifice · to give up|
存活|cúnhuó|살아남다|to survive|
垃圾|lājī|쓰레기|garbage · trash|
分类|fēnlèi|분류하다|to classify · to categorize|
回收|huíshōu|재활용하다|to recycle · to reclaim|
有害|yǒuhài|해롭다|harmful|
加工|jiāgōng|가공하다|to process · to refine|
肥料|féiliào|비료|fertilizer|
脚印|jiǎoyìn|발자국|footprint|
目标|mùbiāo|목표|goal · target|
滴落|dīluò|방울져 떨어지다|to drip|
辛苦|xīnkǔ|고생스럽다|hard · arduous|
季节|jìjié|계절|season|
复苏|fùsū|되살아나다|to recover · to revive|
生机|shēngjī|생기|vitality · life force|
奔放|bēnfàng|거침없다|bold and free|
果实|guǒshí|열매|fruit · crop|
累累|léiléi|주렁주렁|heavy with fruit|
枫叶|fēngyè|단풍잎|maple leaf|
丰收|fēngshōu|풍년이 들다|bountiful harvest · to have a good harvest|
宁静|níngjìng|고요하다|calm · peaceful|
纯洁|chúnjié|순결하다|to purify · to cleanse|
交替|jiāotì|번갈아 바뀌다|to alternate · to take turns|
诚信|chéngxìn|정직과 신용|integrity · good faith|
美德|měidé|미덕|virtue · moral excellence|
信守|xìnshǒu|굳게 지키다|to keep faith with|
承诺|chéngnuò|약속|to promise · to commit|
赢得|yíngdé|얻다|to win · to gain|
感动|gǎndòng|감동하다|moving · touching|
归还|guīhuán|돌려주다|to return|
撒谎|sāhuǎng|거짓말하다|to lie · to tell a lie|
欺骗|qīpiàn|속이다|to deceive · to cheat|
坚守|jiānshǒu|굳게 지키다|to hold fast to · to maintain|
#독해에 나오는 단어 7
真挚|zhēnzhì|진실하다|sincere · genuine|
友谊|yǒuyì|우정|friendship|
微笑|wēixiào|미소|smile · to smile|
善意|shànyì|선의|goodwill · benevolence|
自信|zìxìn|자신감|to be confident · to have confidence|
公平|gōngpíng|공평하다|fair · impartial|
拖延|tuōyán|미루다|to delay · to postpone|
抓住|zhuāzhù|붙잡다|to seize|
植物|zhíwù|식물|plant|
本领|běnlǐng|능력, 재주|skill · ability|
神奇|shénqí|신기하다|magical · miraculous|
向日葵|xiàngrìkuí|해바라기|sunflower|
含羞草|hánxiūcǎo|미모사|mimosa|
触碰|chùpèng|건드리다|to touch|
蒲公英|púgōngyīng|민들레|dandelion|
种子|zhǒngzi|씨앗|seed|
飘散|piāosàn|흩날리다|to drift away|
繁衍|fányǎn|번식하다|to multiply · to reproduce|
后代|hòudài|후대|descendants · posterity|
展现|zhǎnxiàn|드러내다|to display · to show|
礼貌|lǐmào|예의|polite · courteous|
打扰|dǎrǎo|방해하다|to disturb · to bother|
抱歉|bàoqiàn|미안하다|sorry · apologetic|
化解|huàjiě|풀다, 없애다|to resolve · to eliminate|
矛盾|máodùn|갈등, 모순|conflicted · contradictory|
和谐|héxié|조화롭다|harmonious · in harmony|
作息|zuòxī|일과 쉼|work and rest schedule|
高效|gāoxiào|효율이 높다|highly effective · efficient|
海洋|hǎiyáng|바다|ocean · sea|
巨大|jùdà|거대하다|huge · enormous|
宝库|bǎokù|보물 창고|treasure trove · treasure house|
神秘|shénmì|신비롭다|mysterious · enigmatic|
凶猛|xiōngměng|사납다|fierce · violent|
鲨鱼|shāyú|상어|shark|
温顺|wēnshùn|온순하다|gentle and tame|
海豚|hǎitún|돌고래|dolphin|
珊瑚|shānhú|산호|coral|
蕴藏|yùncáng|간직하다, 묻혀 있다|to contain · to hold in store|
天然|tiānrán|천연의|natural · innate|
揭开|jiēkāi|밝혀내다|to uncover|
筷子|kuàizi|젓가락|chopsticks|
#독해에 나오는 단어 8
配合|pèihé|협력하다|to coordinate with · to cooperate|
强大|qiángdà|강하다|powerful · strong|
集体|jítǐ|단체|collective · group|
害怕|hàipà|두려워하다|to be afraid · to fear|
破坏|pòhuài|파괴하다|to destroy · to damage|
掌握|zhǎngwò|익히다|to master · to grasp|
增长|zēngzhǎng|늘다|to grow · to increase|
阅读|yuèdú|읽다|to read · reading|
学习|xuéxí|공부하다|to study · to learn|
鉴别|jiànbié|구별해 내다|to identify · to distinguish|
分辨|fēnbiàn|가려내다|to distinguish · to differentiate|
区别|qūbié|차이|difference · distinction|
检查|jiǎnchá|검사하다|to check · to examine|
整理|zhěnglǐ|정리하다|to organize · to tidy up|
设计|shèjì|설계하다|to design · design|
修改|xiūgǎi|고치다|to revise · to modify|
详细|xiángxì|자세하다|detailed · thorough|
明确|míngquè|분명하다|clear · definite|
提前|tíqián|앞당기다|ahead of time · early|
不良|bùliáng|나쁘다|bad · harmful|
烫伤|tàngshāng|데다|to scald|
助跑|zhùpǎo|도움닫기|run-up|
起跳|qǐtiào|뛰어오르다|to take off (jump)|
偏差|piānchā|오차|deviation · discrepancy|
缓慢|huǎnmàn|느리다|slow · sluggish|
极端|jíduān|극단적이다|extreme end · extreme point|
集中|jízhōng|모으다|to concentrate · to focus|
周围|zhōuwéi|주위|surroundings · vicinity|
内部|nèibù|내부|internal · inside|
自然界|zìránjiè|자연계|natural world · nature|
质疑|zhìyí|의문을 가지다|to question · to challenge|
猜测|cāicè|추측하다|to guess · to speculate|
失败|shībài|실패하다|to fail · failure|
枯燥|kūzào|지루하다|boring · dull|
勇敢|yǒnggǎn|용감하다|brave · courageous|
马虎|mǎhu|덜렁대다|careless · sloppy|
脆弱|cuìruò|약하다|fragile · vulnerable|
乐观|lèguān|낙관적이다|optimistic · hopeful|
增强|zēngqiáng|강하게 하다|to strengthen · to enhance|
伤害|shānghài|해치다|to harm · to hurt|
`;
