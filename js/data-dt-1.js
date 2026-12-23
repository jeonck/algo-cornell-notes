/* 알고리즘 코넬 노트 데이터 (dt1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dt-divide",
 "s": "dt",
 "area": "분할정복",
 "title": "분할정복의 원리와 적용",
 "kw": [
  "분할·정복·결합",
  "독립 부분문제",
  "마스터 정리",
  "최대 부분 배열",
  "카데인",
  "임계 크기",
  "부분문제 중복"
 ],
 "cues": [
  [
   "분할정복(Divide and Conquer)의 3단계와 일반 점화식은?",
   "① 분할: 문제를 같은 형태의 작은 부분문제 a개(크기 n/b)로 나눔 ② 정복: 부분문제를 재귀로 풂(충분히 작으면 직접 풂) ③ 결합: 부분해를 합쳐 원래 해를 만듦. 점화식은 T(n) = a·T(n/b) + f(n)이고, f(n)이 분할·결합 비용이므로 마스터 정리로 복잡도를 바로 읽는다."
  ],
  [
   "분할정복이 효과적이려면 부분문제가 어떤 성질을 가져야 하나?",
   "부분문제가 서로 독립(겹치지 않음)이어야 한다. 겹치면 같은 부분문제를 지수적으로 반복 계산한다(순진한 피보나치: fib(20)에 21,891회 호출). 또한 결합 비용 f(n)이 작아야 하며, 분할이 균형(n/2씩)일수록 재귀 깊이가 O(log n)으로 줄어든다."
  ],
  [
   "최대 부분 배열 문제를 분할정복으로 풀면 왜 Θ(n log n)인가? 더 빠른 방법은?",
   "배열을 반으로 나눠 왼쪽 최대·오른쪽 최대·중앙을 가로지르는 최대(중앙에서 양쪽으로 누적합, Θ(n)) 중 최댓값을 고른다. T(n) = 2T(n/2) + Θ(n) → 마스터 정리 경우 2 → Θ(n log n). 카데인(Kadane) 알고리즘은 \"i에서 끝나는 최대합\" 상태 하나를 갱신하는 DP로 Θ(n)이다."
  ],
  [
   "이진 탐색·합병 정렬·퀵 정렬·거듭제곱의 점화식과 복잡도는?",
   "이진 탐색 T(n)=T(n/2)+O(1) → O(log n). 합병 정렬 T(n)=2T(n/2)+Θ(n) → Θ(n log n)(결합이 비쌈). 퀵 정렬 평균 T(n)=2T(n/2)+Θ(n) → Θ(n log n), 최악 T(n)=T(n-1)+Θ(n) → Θ(n²)(분할이 비쌈). 거듭제곱 xⁿ은 T(n)=T(n/2)+O(1) → 곱셈 O(log n)회(3¹⁰⁰⁰에 16회)."
  ],
  [
   "재귀 분할정복에서 임계 크기(cutoff)를 두는 이유는?",
   "작은 입력에서는 재귀 호출·임시 배열 할당 같은 상수 오버헤드가 점근적 이점보다 크다. 그래서 n ≤ 16~64 정도에서 삽입 정렬 같은 단순 알고리즘으로 전환한다(Timsort·Introsort가 이렇게 함). 4096개 합병 정렬에서 cutoff 32면 호출 수가 8191 → 255로 줄고 비교 횟수는 늘어난다. 최적값은 실측으로 정한다."
  ],
  [
   "분할정복과 동적계획법(DP)은 어떻게 구분하나?",
   "둘 다 큰 문제를 부분문제로 나누지만, 분할정복은 부분문제가 독립이라 하향식 재귀로 한 번씩만 풀고, DP는 부분문제가 중복되므로 결과를 표에 저장(메모이제이션·타뷸레이션)해 재사용한다. 판단 기준은 \"재귀 트리에 같은 부분문제가 반복 등장하는가\"이다."
  ]
 ],
 "notes": "## 1. 정의와 3단계\n- 분할정복(Divide and Conquer): 문제를 같은 형태의 더 작은 부분문제로 **분할(Divide)** → 재귀로 **정복(Conquer)** → 부분해를 **결합(Combine)**.\n- 일반 점화식 T(n) = a·T(n/b) + f(n). a = 부분문제 수, n/b = 부분문제 크기, f(n) = 분할+결합 비용.\n- 마스터 정리로 판정: n^(log_b a)와 f(n) 중 큰 쪽이 지배(같으면 log n 배).\n- 정당성은 강한 귀납법: \"크기 < n인 모든 입력에서 옳다\"를 가정하고 결합 단계가 옳음을 보이면 끝.\n\n## 2. 대표 사례와 점화식\n| 알고리즘 | 분할 | 결합 | 점화식 | 복잡도 |\n|---|---|---|---|---|\n| 이진 탐색 | 중앙 비교 O(1) | 없음 | T(n/2)+O(1) | O(log n) |\n| 합병 정렬 | 반으로 O(1) | 합병 Θ(n) | 2T(n/2)+Θ(n) | Θ(n log n) |\n| 퀵 정렬 | 분할 Θ(n) | 없음 | 평균 2T(n/2)+Θ(n), 최악 T(n-1)+Θ(n) | 평균 Θ(n log n), 최악 Θ(n²) |\n| 거듭제곱 xⁿ | n/2 | 제곱 1~2회 | T(n/2)+O(1) | 곱셈 O(log n) |\n| 최대 부분 배열 | 반으로 | 중앙 횡단 Θ(n) | 2T(n/2)+Θ(n) | Θ(n log n) |\n| 카라츠바 곱셈 | 반으로 | 덧셈 Θ(n) | 3T(n/2)+Θ(n) | Θ(n^1.585) |\n- 합병 정렬은 \"결합이 비싸고 분할이 싸다\", 퀵 정렬은 \"분할이 비싸고 결합이 없다\"는 대비가 답안 포인트.\n\n## 3. 최대 부분 배열: 분할정복 vs 카데인\n- 해는 ① 왼쪽 절반 안 ② 오른쪽 절반 안 ③ 중앙을 가로지름, 셋 중 하나. ③은 중앙에서 양쪽으로 누적합을 늘려 Θ(n)에 구한다.\n\n~~~python\nimport random\n\ndef max_crossing(a, lo, mid, hi):\n    s, best_l, li = 0, float('-inf'), mid\n    for i in range(mid, lo - 1, -1):\n        s += a[i]\n        if s > best_l: best_l, li = s, i\n    s, best_r, ri = 0, float('-inf'), mid + 1\n    for j in range(mid + 1, hi + 1):\n        s += a[j]\n        if s > best_r: best_r, ri = s, j\n    return best_l + best_r, li, ri\n\ndef max_sub_dc(a, lo, hi):              # T(n) = 2T(n/2) + Θ(n) → Θ(n log n)\n    if lo == hi:\n        return a[lo], lo, hi\n    mid = (lo + hi) // 2\n    return max(max_sub_dc(a, lo, mid), max_sub_dc(a, mid + 1, hi),\n               max_crossing(a, lo, mid, hi), key=lambda t: t[0])\n\ndef kadane(a):                           # Θ(n): 'i에서 끝나는 최대합' 상태 하나짜리 DP\n    best, cur = a[0], 0\n    for x in a:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best\n\nA = [13, -3, -25, 20, -3, -16, -23, 18, 20, -7, 12, -5, -22, 15, -4, 7]\nprint(max_sub_dc(A, 0, len(A) - 1))    # → (43, 7, 10)\nprint(kadane(A))                         # → 43\n\nrandom.seed(1)\nfor _ in range(300):\n    a = [random.randint(-20, 20) for _ in range(random.randint(1, 30))]\n    brute = max(sum(a[i:j + 1]) for i in range(len(a)) for j in range(i, len(a)))\n    assert max_sub_dc(a, 0, len(a) - 1)[0] == kadane(a) == brute\nprint('300개 무작위 입력: 분할정복 = 카데인 = 브루트포스')   # → 300개 무작위 입력: 분할정복 = 카데인 = 브루트포스\n~~~\n\n## 4. 부적합 사례: 부분문제 중복\n- fib(n) = fib(n-1) + fib(n-2)는 모양은 분할정복이지만 부분문제가 겹쳐 호출 수가 Θ(φⁿ)으로 폭증한다. 이때는 DP(메모이제이션)로 O(n).\n- 반면 거듭제곱은 부분문제가 하나뿐이라 O(log n)이다.\n\n~~~python\ncalls = 0\ndef fib(n):                      # 부분문제가 겹치는 '가짜 분할정복'\n    global calls\n    calls += 1\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nmuls = 0\ndef power(x, n):                 # T(n) = T(n/2) + O(1) → 곱셈 O(log n)회\n    global muls\n    if n == 0:\n        return 1\n    h = power(x, n // 2)\n    muls += 1\n    r = h * h\n    if n % 2:\n        muls += 1\n        r *= x\n    return r\n\nprint(fib(20), calls)            # → 6765 21891\ncalls = 0; fib(25); print(calls) # → 242785\nprint(power(3, 1000) == 3 ** 1000, muls)   # → True 16\n~~~\n- 1000 = 1111101000₂: 비트 10개(제곱 10회) + 1인 비트 6개(곱 6회) = 16회. RSA 모듈러 거듭제곱의 기본 원리.\n\n## 5. 재귀 오버헤드와 임계 크기\n~~~python\nimport random\nstat = {'calls': 0, 'cmp': 0}\n\ndef insertion(a, lo, hi):\n    for i in range(lo + 1, hi + 1):\n        x, j = a[i], i - 1\n        while j >= lo:\n            stat['cmp'] += 1\n            if a[j] <= x: break\n            a[j + 1] = a[j]; j -= 1\n        a[j + 1] = x\n\ndef msort(a, lo, hi, cutoff):\n    stat['calls'] += 1\n    if hi - lo + 1 <= cutoff:          # 임계 크기 이하는 삽입 정렬로\n        insertion(a, lo, hi); return\n    mid = (lo + hi) // 2\n    msort(a, lo, mid, cutoff); msort(a, mid + 1, hi, cutoff)\n    left, right, i, j, k = a[lo:mid + 1], a[mid + 1:hi + 1], 0, 0, lo\n    while i < len(left) and j < len(right):\n        stat['cmp'] += 1\n        if left[i] <= right[j]: a[k] = left[i]; i += 1\n        else: a[k] = right[j]; j += 1\n        k += 1\n    a[k:hi + 1] = left[i:] + right[j:]\n\nrandom.seed(7)\ndata = [random.random() for _ in range(4096)]\nfor cutoff in (1, 8, 32, 128):\n    stat.update(calls=0, cmp=0)\n    b = data[:]; msort(b, 0, len(b) - 1, cutoff)\n    assert b == sorted(data)\n    print(cutoff, stat['calls'], stat['cmp'])\n# 출력(cutoff, 호출 수, 비교 수):\n# 1 8191 44010\n# 8 1023 45834\n# 32 255 63805\n# 128 63 153287\n~~~\n- 호출 수는 급감하고 비교 수는 늘어난다. 실제 이득은 \"호출·할당 비용 vs 추가 비교 비용\"의 균형이라 언어·CPU별 실측으로 정한다(CPython 리스트 정렬은 minrun 32~64 구간을 이진 삽입 정렬로 처리).\n\n## 6. 분할정복·DP·탐욕 비교\n| 구분 | 분할정복 | 동적계획법 | 탐욕 |\n|---|---|---|---|\n| 부분문제 | 독립 | 중복 | 하나만 남김 |\n| 방향 | 하향식 재귀 | 하향(메모)·상향(표) | 한 방향 선택 |\n| 핵심 성질 | 결합 가능성 | 최적 부분구조+중복 | 탐욕 선택 속성+최적 부분구조 |\n| 예 | 합병·퀵·FFT | 배낭·LCS | 활동 선택·허프만 |\n\n## 7. 실무 연결\n- 병렬화: 부분문제가 독립이므로 포크-조인(Java ForkJoinPool, Rayon), MapReduce의 map(분할)·reduce(결합)가 같은 구조다.\n- 대용량 처리: 외부 정렬, 분산 집계(파티션별 부분 집계 → 병합), 데이터베이스 병렬 해시 조인의 파티셔닝.\n- 재귀 깊이: 파이썬 기본 재귀 한도는 1000이라 불균형 분할(정렬된 입력에 첫 원소 피벗)은 RecursionError 위험 → 작은 쪽 먼저 재귀, 나머지는 반복문으로.\n\n> 기술사 포인트: \"3단계 정의 → 점화식 → 마스터 정리로 복잡도\" 흐름을 꼭 쓰고, 적용 조건(독립 부분문제)과 부적합 사례(피보나치)를 대비시키면 DP·탐욕 비교 문항까지 한 번에 대응된다.",
 "sum": "분할정복은 독립 부분문제로 나눠 재귀로 풀고 결합하며, 복잡도는 T(n)=aT(n/b)+f(n)을 마스터 정리로 구한다. 부분문제가 겹치면 DP로 바꿔야 하고, 작은 입력에서는 재귀 오버헤드 때문에 임계 크기 이하를 단순 알고리즘으로 처리한다.",
 "essay": {
  "q": "분할정복(Divide and Conquer)에 대하여 가. 개념과 적용 조건 나. 최대 부분 배열 문제의 분할정복 풀이와 복잡도 분석(카데인 알고리즘과 비교) 다. 동적계획법·탐욕 알고리즘과의 비교 및 실무 적용 시 고려사항을 설명하시오.",
  "intro": "큰 문제를 독립된 작은 문제로 나눠 풀고 합치는 설계 기법으로, 정렬·FFT·병렬 처리(MapReduce)의 기본 골격이다.",
  "body": [
   "분할·정복·결합 3단계, 점화식 T(n)=aT(n/b)+f(n)과 마스터 정리, 적용 조건(독립 부분문제·작은 결합 비용·균형 분할)",
   "최대 부분 배열: 왼쪽·오른쪽·중앙 횡단 3경우, 횡단 Θ(n) → Θ(n log n); 카데인 Θ(n)과 비교, 단계 추적 예시",
   "부분문제 중복 시 부적합(피보나치 Θ(φⁿ) 호출) → DP 전환, 탐욕과의 성질 비교표",
   "실무: 임계 크기(삽입 정렬 전환), 재귀 깊이 제한, 포크-조인·MapReduce 병렬화"
  ],
  "concl": "분할정복은 \"독립성\"이 성립할 때 병렬성과 단순한 정당성 증명을 함께 주므로, 복잡도뿐 아니라 하드웨어·재귀 비용까지 실측해 임계값을 정하는 것이 실무 핵심이다.",
  "kw": [
   "분할",
   "결합",
   "마스터 정리",
   "독립 부분문제",
   "Θ(n log n)",
   "카데인",
   "임계 크기",
   "중복 부분문제",
   "MapReduce"
  ]
 },
 "rel": [
  "fd-recurrence",
  "fd-merge-sort",
  "dt-dp"
 ]
},
{
 "id": "dt-dc-advanced",
 "s": "dt",
 "area": "분할정복",
 "title": "고급 분할정복: 카라츠바·슈트라센·FFT·최근접 쌍",
 "kw": [
  "카라츠바",
  "슈트라센",
  "행렬 곱 지수 ω",
  "FFT",
  "최근접 점 쌍",
  "수치 안정성",
  "GMP 임계값",
  "툼-쿡"
 ],
 "cues": [
  [
   "카라츠바(Karatsuba) 곱셈이 O(n^1.585)인 이유는?",
   "x=a·Bʰ+b, y=c·Bʰ+d일 때 ac, bd, (a+b)(c+d) 세 번의 곱으로 ad+bc = (a+b)(c+d)-ac-bd를 얻는다. 곱셈 4회를 3회로 줄여 T(n)=3T(n/2)+Θ(n) → Θ(n^log₂3) ≈ Θ(n^1.585). 덧셈이 늘어나므로 작은 수에서는 학교 곱셈이 더 빠르다."
  ],
  [
   "슈트라센(Strassen) 알고리즘의 핵심과 복잡도, 실무 한계는?",
   "2×2 블록 행렬 곱을 곱셈 8회 대신 7회(덧셈 18회)로 계산해 T(n)=7T(n/2)+Θ(n²) → Θ(n^log₂7) ≈ Θ(n^2.807). 한계: ① 부동소수점 오차가 고전 방식보다 커짐(성분별 오차 한계가 아닌 노름 기준 한계만 보장) ② 임시 행렬 메모리 ③ 큰 상수·캐시 비효율로 BLAS(GEMM)는 대부분 고전 O(n³) 블록 알고리즘을 쓴다."
  ],
  [
   "행렬 곱 지수 ω의 최신 상한은? (2026년 12월 기준)",
   "동료 심사를 거친 최신값은 ω < 2.371339(Alman·Duan·Vassilevska Williams 외, 2024 arXiv·SODA 2025). 2026년 8월 프리프린트(Dupont 외, AlphaEvolve 활용)가 ω < 2.371177을 보였고, 2026년 10월 OpenAI가 ω ≤ 9/4 = 2.25를 주장했으며 여러 독립 연구진이 해설·Lean 형식화를 냈으나 심사 전이다(확인 필요). 하한은 자명한 ω ≥ 2뿐이고, 이들 \"은하 알고리즘\"은 실무에서 쓰이지 않는다."
  ],
  [
   "최근접 점 쌍(Closest Pair) 분할정복이 O(n log n)인 근거는?",
   "x 기준으로 반 분할 후 좌우 최소 거리 d를 구하고, 경계선에서 폭 2d 띠(strip) 안의 점만 y 순으로 검사한다. d×2d 직사각형에 서로 d 이상 떨어진 점은 최대 8개뿐이라 각 점은 위쪽 7개 이내만 비교 → 결합 Θ(n). y 정렬을 합병으로 유지하면 T(n)=2T(n/2)+Θ(n) → Θ(n log n). 비교 기반 모델에서 원소 유일성 하한 때문에 최적이다."
  ],
  [
   "FFT로 다항식 곱셈이 O(n log n)이 되는 과정은?",
   "① 계수 표현을 2의 거듭제곱 길이로 패딩 ② FFT로 1의 n제곱근에서 평가(짝수·홀수 계수로 분할, 회전 인자 ωᵏ로 나비 연산: T(n)=2T(n/2)+Θ(n)) ③ 점별 곱 Θ(n) ④ 역 FFT로 보간. 직접 합성곱 Θ(n²) 대비 Θ(n log n). 정수 곱셈에서는 반올림 오차를 피하려 NTT(정수론적 변환)를 쓰기도 한다."
  ],
  [
   "실무 큰 수 라이브러리는 어떤 곱셈 알고리즘을 언제 쓰나?",
   "GMP는 크기(limb 수)에 따라 학교 곱셈 → 카라츠바(MUL_TOOM22_THRESHOLD) → 툼-3·툼-4·툼-6.5·툼-8.5 → FFT(MUL_FFT_THRESHOLD) 순으로 바꾸고, 임계값은 CPU별 튜닝으로 정한다. CPython int는 KARATSUBA_CUTOFF 70 digit(30비트 digit 기준 약 2,100비트) 이상에서 카라츠바를 쓴다."
  ]
 ],
 "notes": "## 1. 공통 아이디어: 곱셈 횟수 줄이기\n- 덧셈은 싸고 재귀 곱셈은 비싸다. **부분 곱 수 a를 줄이면** 지수 log_b a가 내려간다.\n| 알고리즘 | 점화식 | 복잡도 | 고전 대비 |\n|---|---|---|---|\n| 카라츠바 정수 곱 | 3T(n/2)+Θ(n) | Θ(n^1.585) | 학교 곱셈 Θ(n²) |\n| 툼-쿡 3 | 5T(n/3)+Θ(n) | Θ(n^1.465) | 카라츠바 일반화 |\n| 슈트라센 행렬 곱 | 7T(n/2)+Θ(n²) | Θ(n^2.807) | Θ(n³) |\n| FFT 다항식 곱 | 2T(n/2)+Θ(n) | Θ(n log n) | Θ(n²) |\n| 최근접 점 쌍 | 2T(n/2)+Θ(n) | Θ(n log n) | Θ(n²) |\n\n## 2. 카라츠바 곱셈\n- ad+bc = (a+b)(c+d) − ac − bd → 곱 4회를 3회로. 아래는 8비트 이하를 \"하드웨어 곱 1회\"로 센다.\n\n~~~python\nimport random\ncnt = 0\ndef karatsuba(x, y):\n    global cnt\n    n = max(x.bit_length(), y.bit_length())\n    if n <= 8:                       # 기저: 8비트 이하 = 하드웨어 곱셈 1회\n        cnt += 1\n        return x * y\n    h = n // 2\n    a, b = x >> h, x & ((1 << h) - 1)    # x = a·2^h + b\n    c, d = y >> h, y & ((1 << h) - 1)\n    ac, bd = karatsuba(a, c), karatsuba(b, d)\n    mid = karatsuba(a + b, c + d) - ac - bd  # 곱 3회로 ad+bc 확보\n    return (ac << (2 * h)) + (mid << h) + bd\n\nrandom.seed(3)\nfor bits in (64, 512, 4096):\n    x, y = random.getrandbits(bits) | 1 << (bits - 1), random.getrandbits(bits) | 1 << (bits - 1)\n    cnt = 0\n    assert karatsuba(x, y) == x * y\n    school = (bits // 8) ** 2            # 학교 곱셈: 8비트 조각 (n/8)²회\n    print(bits, cnt, school, round(cnt / school, 3))\n# 출력(비트, 카라츠바 곱 수, 학교 곱셈 곱 수, 비율):\n# 64 55 64 0.859\n# 512 1405 4096 0.343\n# 4096 38181 262144 0.146\n~~~\n- 512→4096비트(8배)에서 곱 수 약 27배(8^1.585 ≈ 27), 학교 곱셈은 64배.\n\n## 3. 슈트라센과 수치 안정성\n~~~python\nimport random\nfrom fractions import Fraction\ncnt = 0\ndef add(A, B): return [[a + b for a, b in zip(r, s)] for r, s in zip(A, B)]\ndef sub(A, B): return [[a - b for a, b in zip(r, s)] for r, s in zip(A, B)]\ndef classic(A, B):\n    n = len(A)\n    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]\n\ndef strassen(A, B):\n    global cnt\n    n = len(A)\n    if n == 1:\n        cnt += 1\n        return [[A[0][0] * B[0][0]]]\n    h = n // 2\n    q = lambda M, r, c: [row[c * h:(c + 1) * h] for row in M[r * h:(r + 1) * h]]\n    A11, A12, A21, A22 = q(A, 0, 0), q(A, 0, 1), q(A, 1, 0), q(A, 1, 1)\n    B11, B12, B21, B22 = q(B, 0, 0), q(B, 0, 1), q(B, 1, 0), q(B, 1, 1)\n    M1 = strassen(add(A11, A22), add(B11, B22)); M2 = strassen(add(A21, A22), B11)\n    M3 = strassen(A11, sub(B12, B22));           M4 = strassen(A22, sub(B21, B11))\n    M5 = strassen(add(A11, A12), B22);           M6 = strassen(sub(A21, A11), add(B11, B12))\n    M7 = strassen(sub(A12, A22), add(B21, B22))\n    C11, C12 = add(sub(add(M1, M4), M5), M7), add(M3, M5)\n    C21, C22 = add(M2, M4), add(sub(add(M1, M3), M2), M6)\n    return [l + r for l, r in zip(C11, C12)] + [l + r for l, r in zip(C21, C22)]\n\nrandom.seed(5)\nfor n in (2, 4, 16, 32):\n    A = [[random.randint(-9, 9) for _ in range(n)] for _ in range(n)]\n    B = [[random.randint(-9, 9) for _ in range(n)] for _ in range(n)]\n    cnt = 0\n    assert strassen(A, B) == classic(A, B)       # 정수: 정확히 일치\n    print(n, cnt, n ** 3)                        # 곱 수 7^k vs 8^k\n# 출력: 2 7 8 / 4 49 64 / 16 2401 4096 / 32 16807 32768 (한 줄씩)\n\nrandom.seed(11)                                  # 크기가 들쭉날쭉한 부동소수점 행렬\nn = 32\nA = [[random.uniform(-1, 1) * 10 ** random.randint(-4, 4) for _ in range(n)] for _ in range(n)]\nB = [[random.uniform(-1, 1) * 10 ** random.randint(-4, 4) for _ in range(n)] for _ in range(n)]\nexact = classic([[Fraction(x) for x in r] for r in A], [[Fraction(x) for x in r] for r in B])\nerr = lambda C: float(max(abs(Fraction(C[i][j]) - exact[i][j]) for i in range(n) for j in range(n)))\nprint(f'{err(classic(A, B)):.1e} {err(strassen(A, B)):.1e}')   # → 1.0e-08 4.3e-07\n~~~\n- 같은 입력에서 최대 절대 오차가 약 40배. 뺄셈으로 큰 값끼리 상쇄되는 단계가 있기 때문이다.\n\n## 4. 최근접 점 쌍과 FFT\n~~~python\nimport math, random\ndef closest(points):\n    def rec(p):                                  # p: x 정렬 → (최소 거리, y 정렬본)\n        if len(p) <= 3:\n            d = min((math.dist(a, b) for i, a in enumerate(p) for b in p[i + 1:]), default=math.inf)\n            return d, sorted(p, key=lambda t: t[1])\n        mid = len(p) // 2; xm = p[mid][0]\n        (dl, yl), (dr, yr) = rec(p[:mid]), rec(p[mid:])\n        d = min(dl, dr)\n        ys = sorted(yl + yr, key=lambda t: t[1])  # 정렬된 두 런 → Timsort가 선형 합병\n        strip = [q for q in ys if abs(q[0] - xm) < d]\n        for k, a in enumerate(strip):            # 각 점은 위쪽 최대 7개만\n            for b in strip[k + 1:k + 8]:\n                d = min(d, math.dist(a, b))\n        return d, ys\n    return rec(sorted(points))[0]\n\ndef fft(a, inv=False):                           # 재귀 쿨리-튜키, len = 2^k\n    n = len(a)\n    if n == 1: return a[:]\n    ev, od = fft(a[0::2], inv), fft(a[1::2], inv)\n    out = [0] * n\n    for k in range(n // 2):\n        w = cmath.exp((1 if inv else -1) * 2j * math.pi * k / n) * od[k]   # 회전 인자\n        out[k], out[k + n // 2] = ev[k] + w, ev[k] - w                     # 나비 연산\n    return out\nimport cmath\ndef poly_mul(p, q):                              # 평가 → 점별 곱 → 보간\n    n = 1\n    while n < len(p) + len(q) - 1: n *= 2\n    r = fft([x * y for x, y in zip(fft(p + [0] * (n - len(p))), fft(q + [0] * (n - len(q))))], True)\n    return [round((v / n).real) for v in r[:len(p) + len(q) - 1]]\n\nrandom.seed(2)\nfor _ in range(200):\n    pts = [(random.randint(0, 500), random.randint(0, 500)) for _ in range(random.randint(2, 60))]\n    assert closest(pts) == min(math.dist(a, b) for i, a in enumerate(pts) for b in pts[i + 1:])\n    p = [random.randint(-50, 50) for _ in range(random.randint(1, 30))]\n    q = [random.randint(-50, 50) for _ in range(random.randint(1, 30))]\n    assert poly_mul(p, q) == [sum(p[i] * q[k - i] for i in range(len(p)) if 0 <= k - i < len(q))\n                              for k in range(len(p) + len(q) - 1)]\nprint(closest([(0, 0), (10, 10), (3, 4), (7, 7), (9, 8)]))   # → 2.23606797749979\nprint(poly_mul([1, 2, 3], [4, 5]))                          # → [4, 13, 22, 15]\n~~~\n- \"7개\": d×2d 직사각형에 서로 d 이상 떨어진 점은 최대 8개(상자 논증).\n\n## 5. 행렬 곱 지수 ω 동향 (2026년 12월 기준)\n- 슈트라센 2.807(1969) → 코퍼스미스-위노그라드 2.3755(1990) → 레이저 방법 개선 2.3728(2014~2021) → 2.371866(2023) → 2.371552(SODA 2024) → **2.371339(Alman 외, SODA 2025, 심사 완료 최신)**.\n- 2026.8 프리프린트(Dupont·Alman·Vassilevska Williams 외, AlphaEvolve로 최적화 개선): ω < 2.371177.\n- 2026.10 OpenAI 프리프린트: ω ≤ 9/4 = 2.25 주장. LMU 뮌헨 연구진 등이 해설·Lean 형식화·구성적 증명을 arXiv에 냈으나 동료 심사 전 (확인 필요). 2026.11 \"ω = 9/4 정확히\"(하한 포함) 주장은 독립 검증 전 (확인 필요).\n- 어느 쪽이든 상수가 천문학적인 \"은하 알고리즘\"이라 BLAS·GPU 커널(cuBLAS)은 고전 O(n³) 블록 알고리즘을 쓴다.\n\n## 6. 실무 연결\n- GMP: 학교 곱셈 → 카라츠바 → 툼-3/4/6.5/8.5 → FFT(쇤하게-슈트라센 계열), 임계값은 CPU별 튜닝. CPython int: KARATSUBA_CUTOFF 70 digit.\n- FFT: 신호 처리, 컨볼루션(대형 커널), 큰 수 곱셈(NTT), 다항식 기반 암호(ML-KEM의 NTT).\n- 최근접 쌍: 지리 근접 탐지. 고차원은 근사 최근접 이웃(HNSW)으로 대체.\n\n> 기술사 포인트: \"곱셈 횟수 a를 줄여 log_b a를 낮춘다\"는 공통 원리로 묶고, 점근 이득 vs 상수·수치 안정성·메모리 trade-off와 임계값 기반 하이브리드(GMP)를 견해로 제시한다. ω 최신값은 \"심사 완료값과 프리프린트 주장\"을 구분해 쓴다.",
 "sum": "카라츠바(3회 곱, n^1.585)·슈트라센(7회 곱, n^2.807)·FFT(n log n)·최근접 쌍(n log n)은 부분 곱 수나 결합 비용을 줄여 지수를 낮춘다. 실무는 상수·수치 안정성 때문에 크기별 임계값으로 알고리즘을 바꾸는 하이브리드를 쓰며, ω는 심사 완료 기준 2.371339이고 2026년 프리프린트에서 더 낮은 값(2.371177, 9/4 주장)이 나왔다.",
 "essay": {
  "q": "고급 분할정복 알고리즘에 대하여 가. 카라츠바 곱셈과 슈트라센 행렬 곱셈의 원리와 복잡도 유도 나. 최근접 점 쌍 문제의 분할정복 풀이와 O(n log n) 정당성 다. 행렬 곱 지수 ω의 연구 동향과 실무 라이브러리의 알고리즘 선택 기준을 설명하시오.",
  "intro": "곱셈·결합 단계의 연산 수를 줄이면 점화식의 지수가 내려간다는 분할정복의 고급 응용으로, 큰 수·행렬·신호 처리의 기반이다.",
  "body": [
   "카라츠바: ad+bc=(a+b)(c+d)-ac-bd, T(n)=3T(n/2)+Θ(n) → Θ(n^1.585); 슈트라센: 곱 7회, Θ(n^2.807)",
   "최근접 쌍: x 분할, 폭 2d 띠, 상자 논증으로 점당 7개 비교, y 합병 유지 → Θ(n log n)",
   "FFT 다항식 곱: 평가-점별 곱-보간, 나비 연산, Θ(n log n)",
   "ω 동향: 2.371339(심사 완료) → 2026 프리프린트 2.371177·9/4 주장(검증 진행 중), 은하 알고리즘 한계",
   "실무: GMP·CPython 임계값 하이브리드, BLAS는 고전 블록 GEMM, 수치 안정성·메모리 trade-off"
  ],
  "concl": "점근 복잡도의 개선은 이론적 이정표이고, 실무 선택은 입력 크기·상수·수치 오차·하드웨어를 실측한 임계값 하이브리드가 정답이다.",
  "kw": [
   "카라츠바",
   "n^1.585",
   "슈트라센",
   "n^2.807",
   "최근접 쌍",
   "FFT",
   "행렬 곱 지수",
   "수치 안정성",
   "임계값"
  ]
 },
 "rel": [
  "dt-divide",
  "fd-recurrence",
  "ap-crypto"
 ]
},
{
 "id": "dt-greedy",
 "s": "dt",
 "area": "탐욕",
 "title": "탐욕 알고리즘과 정당성 증명",
 "kw": [
  "탐욕 선택 속성",
  "최적 부분구조",
  "교환 논증",
  "매트로이드",
  "활동 선택",
  "분할 가능 배낭",
  "거스름돈 반례"
 ],
 "cues": [
  [
   "탐욕 알고리즘(Greedy Algorithm)이 최적해를 보장하려면 어떤 두 성질이 필요한가?",
   "① 탐욕 선택 속성: 지금 가장 좋아 보이는 선택을 포함하는 최적해가 존재한다 ② 최적 부분구조: 그 선택 후 남은 부분문제의 최적해와 합치면 전체 최적해가 된다. 둘 다 증명해야 하며, 직관이나 몇 개 예제 통과로는 부족하다."
  ],
  [
   "교환 논증(Exchange Argument)으로 활동 선택 문제의 탐욕 해가 최적임을 보이는 방법은?",
   "임의의 최적해 O에서 가장 먼저 끝나는 활동을 o₁, 탐욕이 고른 첫 활동(전체에서 종료가 가장 이른 것)을 g₁이라 하면 f(g₁) ≤ f(o₁)이다. O에서 o₁을 g₁로 바꿔도 겹침이 생기지 않고 크기가 같으므로 g₁을 포함한 최적해가 존재한다. 남은 부분문제에 귀납 적용하면 탐욕 해가 최적이다."
  ],
  [
   "분할 가능 배낭과 0/1 배낭에서 탐욕(가치/무게 비율 순)의 결과가 다른 이유는?",
   "분할 가능 배낭은 물건을 쪼갤 수 있어 비율이 가장 높은 것부터 채우는 것이 교환 논증으로 최적이다(O(n log n)). 0/1 배낭은 쪼갤 수 없어 비율 높은 물건이 용량을 어중간하게 남기면 손해다. 예: 용량 50, (60,10)(100,20)(120,30) → 분할 240, 0/1 탐욕 160, 0/1 최적 220(DP 필요, O(nW))."
  ],
  [
   "거스름돈 문제에서 탐욕이 실패하는 예와 성공하는 조건은?",
   "동전 {1,3,4}로 6원: 탐욕 4+1+1=3개, 최적 3+3=2개. {1,10,25}로 30원도 실패(25+5×1=6개 vs 10×3=3개). 한국 동전 {1,5,10,50,100,500}처럼 탐욕이 항상 최적인 체계를 정규(canonical) 동전 체계라 하며, 일반 체계에서는 DP O(x·k)를 쓴다. 정규성은 작은 범위의 반례 탐색으로 판정할 수 있다(Kozen-Zaks: 가장 큰 두 동전 합 미만만 보면 됨)."
  ],
  [
   "매트로이드(Matroid)란 무엇이며 탐욕 알고리즘과 어떤 관계인가?",
   "유한 집합 S와 독립 집합족 I가 ① 공집합 포함·유전성(독립 집합의 부분집합도 독립) ② 교환 성질(|A|<|B|이면 B의 원소 x를 A에 넣어도 독립)을 만족하는 구조. 라도-에드먼즈 정리: 모든 가중치에 대해 \"무거운 것부터 독립성 유지하며 추가\"하는 탐욕이 최적 ⇔ 매트로이드. 그래픽 매트로이드(숲)에서의 탐욕이 크루스컬 MST다."
  ],
  [
   "주어진 최적화 문제에 탐욕을 쓸지 DP를 쓸지 판단하는 기준은?",
   "① 국소 선택 후 부분문제가 하나만 남고 교환 논증이 성립하면 탐욕 ② 선택에 따라 여러 부분문제를 비교해야 하고 부분문제가 겹치면 DP ③ 작은 입력에서 탐욕 vs 전수 조사(또는 DP)를 무작위 비교해 반례가 나오면 탐욕 폐기 ④ 매트로이드 구조로 환원되면 탐욕 확정. 증명이 안 되면 탐욕은 근사·휴리스틱으로만 쓴다."
  ]
 ],
 "notes": "## 1. 정의와 두 성질\n- 탐욕 알고리즘(Greedy Algorithm): 매 단계 **국소적으로 최선인 선택**을 하고 되돌리지 않는다. 선택 기준(종료 시각, 비율, 가중치)이 곧 알고리즘이다.\n- 최적 보장 조건: ① **탐욕 선택 속성**(탐욕 선택을 포함한 최적해 존재) ② **최적 부분구조**(남은 부분문제의 최적해 + 탐욕 선택 = 전체 최적해).\n- 장점은 단순함·속도(대개 정렬 O(n log n) + 선형 스캔), 단점은 정당성 증명이 필요하다는 것.\n\n## 2. 정당성 증명 기법\n- **교환 논증**: 임의의 최적해 O를 탐욕 해 G와 처음 다른 지점에서 G의 선택으로 바꿔도 해가 나빠지지 않음을 보이고, 반복해 O를 G로 바꾼다.\n- **앞서 있기(greedy stays ahead)**: 매 단계 탐욕 해의 진행 척도(예: k번째 선택의 종료 시각)가 어떤 해보다 나쁘지 않음을 귀납으로 보인다.\n- **구조적 한계**: 어떤 해든 넘을 수 없는 하한을 보이고 탐욕이 그 하한을 달성함을 보인다(구간 분할의 최대 겹침 수).\n- **매트로이드**: 문제를 매트로이드의 최대 가중 독립 집합으로 환원하면 정리로 끝.\n\n## 3. 활동 선택과 분할 가능 배낭\n- 활동 선택: \"가장 먼저 끝나는 활동\"을 고르면 남은 시간이 최대가 된다. 시작이 빠른 것·짧은 것 우선은 반례가 있다.\n\n~~~python\nimport random\nfrom itertools import combinations\n\ndef select(acts):                                 # 종료 시각 오름차순 탐욕: O(n log n)\n    chosen, last_end = [], float('-inf')\n    for s, f in sorted(acts, key=lambda a: a[1]):\n        if s >= last_end:                         # 직전 선택과 겹치지 않으면 채택\n            chosen.append((s, f)); last_end = f\n    return chosen\n\nA = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]\nprint(select(A))                                  # → [(1, 4), (5, 7), (8, 11), (12, 16)]\n\ndef ok(sub):\n    sub = sorted(sub, key=lambda a: a[1])\n    return all(sub[i][1] <= sub[i + 1][0] for i in range(len(sub) - 1))\n\nrandom.seed(8)\nfor _ in range(300):\n    acts = []\n    for _ in range(random.randint(1, 10)):\n        s = random.randint(0, 20); acts.append((s, s + random.randint(1, 8)))\n    best = max(k for k in range(len(acts) + 1) if any(ok(c) for c in combinations(acts, k)))\n    assert len(select(acts)) == best\nprint('300개 무작위 사례: 탐욕 해 크기 = 전수 조사 최적')   # → 300개 무작위 사례: 탐욕 해 크기 = 전수 조사 최적\n\ndef frac_knapsack(items, W):                      # (가치, 무게), 단위 무게당 가치 순\n    total = 0.0\n    for v, w in sorted(items, key=lambda t: t[0] / t[1], reverse=True):\n        take = min(w, W); total += v * take / w; W -= take\n        if W == 0: break\n    return total\nprint(frac_knapsack([(60, 10), (100, 20), (120, 30)], 50))   # → 240.0\n~~~\n- 같은 입력의 0/1 배낭은 탐욕(비율 순) 160, 최적 220(무게 20+30) → 쪼갤 수 없으면 탐욕 선택 속성이 깨진다.\n\n## 4. 탐욕이 실패하는 조건: 거스름돈\n~~~python\ndef greedy_coins(coins, x):\n    n = 0\n    for c in sorted(coins, reverse=True):\n        n += x // c; x %= c\n    return n\n\ndef dp_coins(coins, x):                           # 최적해(동적계획법) O(x·k)\n    INF = float('inf'); d = [0] + [INF] * x\n    for v in range(1, x + 1):\n        d[v] = min((d[v - c] + 1 for c in coins if c <= v), default=INF)\n    return d[x]\n\nprint(greedy_coins([1, 3, 4], 6), dp_coins([1, 3, 4], 6))   # → 3 2\ndef first_counterexample(coins, limit=1000):\n    return next((x for x in range(1, limit) if greedy_coins(coins, x) != dp_coins(coins, x)), None)\nprint(first_counterexample([1, 3, 4]))                  # → 6\nprint(first_counterexample([1, 5, 10, 50, 100, 500]))   # → None\nprint(first_counterexample([1, 10, 25]))                # → 30\n~~~\n- 실패 패턴: 지금의 큰 선택이 나중 선택지를 망가뜨림(남은 금액 2원 → 1원 2개). 즉 탐욕 선택을 포함하는 최적해가 없다.\n\n## 5. 매트로이드와 탐욕 최적성\n- 매트로이드 M=(S, I): ① 유전성 ② 교환 성질. 예: 그래픽 매트로이드(사이클 없는 간선 집합), 선형 매트로이드(일차 독립 벡터), 균등 매트로이드(크기 ≤ k).\n- 라도-에드먼즈 정리: 유전적 집합족에서 모든 가중치에 대해 탐욕이 최적 ⇔ 매트로이드. 매칭처럼 교환 성질이 없으면 탐욕이 깨질 수 있다.\n\n~~~python\nimport random\nfrom itertools import combinations\n\ndef matroid_greedy(elems, weight, independent):   # 가중치 내림차순 + 독립성 오라클\n    S = []\n    for e in sorted(elems, key=weight, reverse=True):\n        if independent(S + [e]):\n            S.append(e)\n    return S\n\ndef is_forest(edges):                             # 그래픽 매트로이드: 사이클 없음\n    parent = {}\n    def find(x):\n        parent.setdefault(x, x)\n        while parent[x] != x: x = parent[x]\n        return x\n    for u, v, _ in edges:\n        ru, rv = find(u), find(v)\n        if ru == rv: return False\n        parent[ru] = rv\n    return True\n\ndef is_matching(edges):                           # 매칭: 교환 성질 불성립\n    seen = [x for u, v, _ in edges for x in (u, v)]\n    return len(seen) == len(set(seen))\n\ndef brute(elems, independent):\n    return max(sum(e[2] for e in c) for k in range(len(elems) + 1)\n               for c in combinations(elems, k) if independent(list(c)))\n\nw = lambda e: e[2]\nrandom.seed(6)\nfor _ in range(200):\n    E = [(u, v, random.randint(1, 20)) for u, v in combinations(range(5), 2) if random.random() < 0.6]\n    assert sum(map(w, matroid_greedy(E, w, is_forest))) == brute(E, is_forest)\nprint('그래픽 매트로이드 200회: 탐욕 = 최적')      # → 그래픽 매트로이드 200회: 탐욕 = 최적\n\nP = [('a', 'b', 2), ('b', 'c', 3), ('c', 'd', 2)]     # 경로 a-b-c-d\nprint(sum(map(w, matroid_greedy(P, w, is_matching))), brute(P, is_matching))   # → 3 4\n~~~\n\n## 6. 탐욕 vs 동적계획법 판단\n| 문제 | 탐욕 기준 | 최적 여부 | 근거·대안 |\n|---|---|---|---|\n| 활동 선택 | 종료 시각 빠른 순 | 최적 | 교환 논증 |\n| 분할 가능 배낭 | 가치/무게 비율 | 최적 | 교환 논증 |\n| 0/1 배낭 | 가치/무게 비율 | 실패 | DP O(nW) |\n| 거스름돈(정규 체계) | 큰 동전 순 | 최적 | 정규성 검사 |\n| 거스름돈(일반) | 큰 동전 순 | 실패 | DP O(x·k) |\n| MST | 가벼운 간선 순 | 최적 | 그래픽 매트로이드·컷 성질 |\n| 최대 가중 매칭 | 무거운 간선 순 | 1/2-근사 | 헝가리안·블로섬 |\n| 집합 덮개 | 가장 많이 덮는 집합 | ln n 근사 | NP-hard |\n\n## 7. 실무 연결\n- 네트워크: OSPF의 다익스트라(탐욕), 스패닝 트리 구성. 압축: 허프만. 스케줄링: EDF, 쿠버네티스 스코어 기반 노드 선택(국소 최선, 전역 최적 보장 없음).\n- NP-hard 문제에서 탐욕은 근사 알고리즘의 출발점(집합 덮개 ln n, FFD bin packing 11/9·OPT+6/9).\n\n> 기술사 포인트: 두 성질 정의 → 교환 논증으로 증명 → 반례(거스름돈 1·3·4원, 0/1 배낭) → 매트로이드로 일반화 → DP와 판단 기준표 순서로 쓰면 \"왜 정확한가\"와 \"언제 실패하는가\"를 모두 보여줄 수 있다.",
 "sum": "탐욕은 매 단계 국소 최선을 선택하며, 탐욕 선택 속성과 최적 부분구조가 증명될 때만 최적이다. 교환 논증·앞서 있기·매트로이드(라도-에드먼즈 정리)로 정당성을 보이고, 거스름돈 {1,3,4}·0/1 배낭 같은 반례가 있으면 DP를 쓴다.",
 "essay": {
  "q": "탐욕 알고리즘(Greedy Algorithm)에 대하여 가. 개념과 최적해 보장 조건 나. 활동 선택 문제의 풀이와 교환 논증을 이용한 정당성 증명 다. 탐욕이 실패하는 사례(거스름돈, 0/1 배낭)와 동적계획법과의 선택 기준을 설명하시오.",
  "intro": "매 단계 국소 최선을 확정하는 단순·고속 설계 기법이지만, 최적성은 증명이 있을 때만 성립한다.",
  "body": [
   "개념과 조건: 탐욕 선택 속성·최적 부분구조, 일반 절차(선택 기준 정렬 → 실행 가능성 검사 → 채택)",
   "활동 선택: 종료 시각 순 O(n log n), 단계 추적, 교환 논증(g₁로 o₁ 대체) + 귀납",
   "실패 사례: 거스름돈 {1,3,4} 6원(3개 vs 2개), 0/1 배낭(160 vs 220) → DP",
   "매트로이드: 유전성·교환 성질, 라도-에드먼즈 정리, 크루스컬 MST",
   "판단 기준표와 무작위 브루트포스 비교로 반례 탐색"
  ],
  "concl": "탐욕은 증명이 되면 가장 효율적인 해법이고, 증명이 안 되면 근사·휴리스틱으로 한정해 써야 하므로 \"증명 또는 반례\"를 설계 단계에서 확보하는 것이 핵심이다.",
  "kw": [
   "탐욕 선택 속성",
   "최적 부분구조",
   "교환 논증",
   "활동 선택",
   "매트로이드",
   "거스름돈",
   "0/1 배낭",
   "동적계획법"
  ]
 },
 "rel": [
  "dt-greedy-apps",
  "dt-dp",
  "ap-mst"
 ]
},
{
 "id": "dt-greedy-apps",
 "s": "dt",
 "area": "탐욕",
 "title": "탐욕 응용: 허프만 부호·스케줄링",
 "kw": [
  "허프만 부호",
  "접두어 부호",
  "엔트로피",
  "EDD",
  "SPT",
  "구간 분할",
  "마감 시간 스케줄링",
  "bin packing"
 ],
 "cues": [
  [
   "허프만(Huffman) 부호의 구성 절차와 시간 복잡도는?",
   "① 각 문자를 빈도를 키로 하는 단일 노드로 최소 힙에 넣음 ② 빈도가 가장 작은 두 노드를 꺼내 형제로 묶고 합한 빈도의 부모를 다시 넣음 ③ n-1회 반복 후 남은 루트에서 왼쪽 0·오른쪽 1로 부호 부여. 힙 연산 O(log n) × n-1회 → O(n log n), 빈도가 이미 정렬돼 있으면 큐 2개로 O(n)."
  ],
  [
   "허프만 부호가 최적인 이유(증명의 두 보조정리)는?",
   "① 탐욕 선택: 빈도가 가장 작은 두 문자 x, y가 최대 깊이에서 형제인 최적 트리가 존재한다(더 깊은 형제와 교환해도 비용이 늘지 않음). ② 최적 부분구조: x, y를 빈도 f(x)+f(y)인 새 문자 z로 합친 문제의 최적 트리 T′에서 z를 x, y로 펼친 T는 B(T)=B(T′)+f(x)+f(y)이므로 원래 문제에서도 최적이다. 귀납으로 완성."
  ],
  [
   "접두어 부호(prefix code)와 엔트로피 하한의 관계는?",
   "어떤 부호어도 다른 부호어의 접두어가 아니어서 구분자 없이 즉시 복호할 수 있는 부호다. 크래프트 부등식 ∑2^(-lᵢ) ≤ 1을 만족하며, 평균 길이 L은 섀넌 엔트로피 H = -∑pᵢ log₂ pᵢ 이상이다. 허프만은 문자 단위 부호 중 최적이고 H ≤ L < H+1을 만족한다(CLRS 예제: H ≈ 2.22, L = 2.24비트)."
  ],
  [
   "최대 지연(maximum lateness) 최소화 문제의 탐욕 규칙과 증명은?",
   "EDD(Earliest Due Date): 마감이 빠른 순으로 처리한다. 증명은 교환 논증: 마감 순서가 뒤바뀐 인접 쌍(역전)을 바꾸면 두 작업 중 최대 지연이 늘지 않으므로, 역전이 없는 EDD 순서가 최적이다. 정렬 O(n log n). 실시간 스케줄링 EDF(Earliest Deadline First)의 기반이다."
  ],
  [
   "회의실 배정(구간 분할) 문제의 탐욕 해법과 최적성 근거는?",
   "시작 시각 순으로 정렬하고, 종료 시각 최소 힙으로 \"가장 일찍 비는 방\"이 비어 있으면 재사용, 아니면 새 방을 연다(O(n log n)). 필요한 방 수의 하한은 동시에 겹치는 회의의 최대 개수(깊이)이고, 탐욕은 새 방을 열 때 반드시 그만큼 겹쳐 있으므로 깊이를 정확히 달성 → 최적(구조적 한계 논증)."
  ],
  [
   "SPT 규칙과 가중치가 있을 때의 일반화는?",
   "SPT(Shortest Processing Time): 처리 시간이 짧은 순으로 하면 총(평균) 완료 시간이 최소가 된다(교환 논증: 긴 작업이 앞에 있으면 뒤 작업 모두를 지연). 가중치 wᵢ가 있으면 스미스 규칙(pᵢ/wᵢ 오름차순, WSPT)이 최적이다. 반면 가중 구간 스케줄링이나 다중 머신 makespan은 탐욕이 실패해 DP나 근사가 필요하다."
  ],
  [
   "쿠버네티스 스케줄러의 노드 배치는 왜 최적이 아니라 근사인가?",
   "파드를 노드에 배치하는 문제는 다차원 bin packing으로 NP-hard다. kube-scheduler는 파드 하나씩 필터(자원·어피니티·테인트)로 후보를 거르고 스코어 플러그인(NodeResourcesFit의 LeastAllocated·MostAllocated 전략 등)으로 국소 최선 노드를 고르는 온라인 탐욕이다. 전역 재배치는 디스케줄러·클러스터 오토스케일러 같은 별도 컴포넌트가 맡는다."
  ]
 ],
 "notes": "## 1. 허프만 부호\n- 목표: 문자 빈도 f(c)가 주어질 때 비용 B(T) = ∑ f(c)·depth(c)가 최소인 **접두어 부호** 트리 T를 만든다. 최적 트리는 항상 전이진 트리(모든 내부 노드 자식 2개).\n- 탐욕 규칙: 빈도가 가장 작은 두 노드를 합친다. 최적성: ① 가장 작은 두 문자가 최대 깊이 형제인 최적 트리 존재(교환) ② B(T) = B(T′) + f(x) + f(y)로 축소 문제와 연결(최적 부분구조).\n- 하한: 섀넌 엔트로피 H. 허프만 평균 길이 L은 H ≤ L < H+1. 확률이 2의 음의 거듭제곱이면 L = H.\n\n~~~python\nimport heapq, math\nfrom itertools import count\n\ndef huffman(freq):\n    tie = count()                                 # 동점 순서 고정(결정적 결과)\n    h = [(f, next(tie), ch) for ch, f in freq.items()]\n    heapq.heapify(h)\n    while len(h) > 1:                             # n-1회 병합, 각 O(log n)\n        f1, _, a = heapq.heappop(h)               # 가장 작은 두 빈도를 형제로\n        f2, _, b = heapq.heappop(h)\n        heapq.heappush(h, (f1 + f2, next(tie), (a, b)))\n    codes = {}\n    def walk(node, path):\n        if isinstance(node, str):\n            codes[node] = path or '0'; return\n        walk(node[0], path + '0'); walk(node[1], path + '1')\n    walk(h[0][2], '')\n    return codes\n\nfreq = {'a': 45, 'b': 13, 'c': 12, 'd': 16, 'e': 9, 'f': 5}   # CLRS 예제\ncodes = huffman(freq)\nprint(dict(sorted(codes.items())))   # → {'a': '0', 'b': '101', 'c': '100', 'd': '111', 'e': '1101', 'f': '1100'}\ntotal = sum(freq.values())\navg = sum(freq[c] * len(codes[c]) for c in freq) / total\nH = -sum(f / total * math.log2(f / total) for f in freq.values())\nprint(round(avg, 3), round(H, 3))     # → 2.24 2.22   (H ≤ L < H + 1)\nvals = list(codes.values())\nassert not any(x != y and y.startswith(x) for x in vals for y in vals)   # 접두어 조건\nbits = ''.join(codes[c] for c in 'face')\ninv, cur, out = {v: k for k, v in codes.items()}, '', ''\nfor b in bits:                                    # 구분자 없이 즉시 복호\n    cur += b\n    if cur in inv: out += inv[cur]; cur = ''\nprint(bits, out)                      # → 110001001101 face\n~~~\n- 고정 길이(6문자 → 3비트) 대비 2.24/3 ≈ 75%. 병합 추적: (f5,e9)→14, (c12,b13)→25, (14,d16)→30, (25,30)→55, (a45,55)→100.\n\n## 2. 탐욕 스케줄링 문제 정리\n| 문제 | 목표 | 탐욕 규칙 | 증명 기법 | 복잡도 |\n|---|---|---|---|---|\n| 활동(구간) 선택 | 겹치지 않는 최대 개수 | 종료 빠른 순 | 교환·앞서 있기 | O(n log n) |\n| 구간 분할(회의실) | 최소 방 수 | 시작 순 + 최소 힙 | 깊이 하한 달성 | O(n log n) |\n| 최대 지연 최소화 | max(Cᵢ − dᵢ) 최소 | EDD | 역전 제거 교환 | O(n log n) |\n| 총 완료 시간 | ∑Cᵢ 최소 | SPT | 인접 교환 | O(n log n) |\n| 가중 총 완료 시간 | ∑wᵢCᵢ 최소 | pᵢ/wᵢ 순(스미스) | 인접 교환 | O(n log n) |\n| 마감·이익 단위 작업 | 이익 합 최대 | 이익 큰 순, 마감 전 가장 늦은 칸 | 매트로이드 | O(n²), 유니온-파인드 O(n α(n)) |\n| 가중 구간 스케줄링 | 가중치 합 최대 | (탐욕 실패) | DP + 이진 탐색 | O(n log n) |\n\n~~~python\nimport random\nfrom itertools import permutations\n\ndef lmax(order):                                  # (처리시간, 마감) 순서 → 최대 지연\n    t, worst = 0, 0\n    for p, d in order:\n        t += p; worst = max(worst, t - d)\n    return worst\ndef edd(jobs): return lmax(sorted(jobs, key=lambda j: j[1]))\ndef total_completion(order):\n    t = tot = 0\n    for p in order:\n        t += p; tot += t\n    return tot\ndef spt(ps): return total_completion(sorted(ps))\n\nrandom.seed(9)\nfor _ in range(200):\n    jobs = [(random.randint(1, 9), random.randint(1, 30)) for _ in range(random.randint(1, 6))]\n    assert edd(jobs) == min(lmax(o) for o in permutations(jobs))\n    ps = [p for p, _ in jobs]\n    assert spt(ps) == min(total_completion(o) for o in permutations(ps))\nprint('EDD·SPT 200회: 모든 순열 대비 최적')       # → EDD·SPT 200회: 모든 순열 대비 최적\n\nJ = [(3, 6), (2, 8), (1, 9), (4, 9), (3, 14), (2, 15)]\nprint(edd(J), spt([p for p, _ in J]))             # → 1 43\n~~~\n\n## 3. 구간 분할과 마감 시간 작업\n~~~python\nimport heapq, random\n\ndef min_rooms(meetings):                          # 시작 순 정렬 + 종료 시각 최소 힙\n    heap = []\n    for s, e in sorted(meetings):\n        if heap and heap[0] <= s:\n            heapq.heapreplace(heap, e)            # 가장 일찍 끝나는 방 재사용\n        else:\n            heapq.heappush(heap, e)               # 빈 방이 없으면 새 방\n    return len(heap)\n\ndef depth(meetings):                              # 하한: 동시에 겹치는 최대 개수\n    ev = sorted([(s, 1) for s, _ in meetings] + [(e, -1) for _, e in meetings])\n    cur = best = 0\n    for _, d in ev:                               # 같은 시각이면 종료(-1)가 먼저\n        cur += d; best = max(best, cur)\n    return best\n\nM = [(9, 10), (9, 12), (9, 10), (11, 12), (11, 14), (13, 14), (13, 15), (14, 16)]\nprint(min_rooms(M), depth(M))                     # → 3 3\nrandom.seed(10)\nfor _ in range(500):\n    ms = []\n    for _ in range(random.randint(1, 30)):\n        s = random.randint(0, 48); ms.append((s, s + random.randint(1, 8)))\n    assert min_rooms(ms) == depth(ms)\nprint('500회: 방 개수 = 최대 겹침 수')            # → 500회: 방 개수 = 최대 겹침 수\n\ndef job_seq(jobs, T):                             # (이익, 마감), 단위 시간 작업\n    slot = [None] * (T + 1)\n    for p, d in sorted(jobs, reverse=True):       # 이익 큰 순\n        for t in range(min(d, T), 0, -1):         # 마감 이전 가장 늦은 빈 칸\n            if slot[t] is None:\n                slot[t] = (p, d); break\n    return sum(x[0] for x in slot[1:] if x)\nprint(job_seq([(100, 2), (19, 1), (27, 2), (25, 1), (15, 3)], 3))   # → 142\n~~~\n- job_seq 추적: 100→칸2, 27→칸1, 25·19는 칸 없음, 15→칸3 → 142. \"마감 내 처리 가능한 작업 집합\"이 매트로이드라 탐욕이 최적.\n\n## 4. 실무 연결\n- 압축: DEFLATE(gzip·zip·PNG)는 블록마다 동적 허프만 부호(최대 부호 길이 15비트 제한), HTTP/2 HPACK은 고정 허프만 표, JPEG도 허프만 엔트로피 부호. zstd는 리터럴에 허프만, 시퀀스에 FSE(ANS 계열).\n- 캘린더·회의실 예약: 구간 분할 = 최소 회의실 수, 활동 선택 = 한 방 최대 예약.\n- 리눅스 SCHED_DEADLINE은 EDF + CBS(대역 예약), 실시간 단일 CPU에서 EDF는 이용률 ≤ 1이면 스케줄 가능.\n- 쿠버네티스: 노드 배치는 다차원 bin packing(NP-hard)이라 kube-scheduler는 필터 → 스코어(LeastAllocated는 분산, MostAllocated는 집적) 탐욕. 비용 최적화 도구도 FFD 같은 근사 사용.\n\n> 기술사 포인트: 허프만은 \"구성 절차 추적 → 두 보조정리로 최적성 → 엔트로피 하한 H ≤ L < H+1\"까지 쓰고, 스케줄링은 목표 함수별 탐욕 규칙 표(EDD·SPT·스미스·구간 분할)와 탐욕이 실패하는 가중 구간·bin packing을 대비시킨다.",
 "sum": "허프만 부호는 가장 작은 두 빈도를 반복 병합해 O(n log n)에 최적 접두어 부호를 만들고, 평균 길이는 엔트로피 H 이상 H+1 미만이다. 스케줄링에서는 목표에 따라 EDD(최대 지연)·SPT(총 완료 시간)·구간 분할(최소 방)이 교환 논증이나 하한 달성으로 최적이며, bin packing·가중 구간처럼 탐욕이 실패하는 문제는 근사·DP를 쓴다.",
 "essay": {
  "q": "탐욕 알고리즘의 응용에 대하여 가. 허프만 부호의 구성 과정(문자 빈도 a:45, b:13, c:12, d:16, e:9, f:5)과 최적성 증명 나. 최대 지연 최소화(EDD)·총 완료 시간 최소화(SPT)·회의실 배정 문제의 탐욕 규칙과 정당성 다. 쿠버네티스 등 실무 스케줄링에서 탐욕의 한계와 보완책을 설명하시오.",
  "intro": "허프만 부호와 스케줄링은 탐욕 선택이 교환 논증·하한 달성으로 최적임을 증명할 수 있는 대표 응용이며, 압축과 자원 배치의 기반이다.",
  "body": [
   "허프만: 최소 힙 병합 추적(14→25→30→55→100), 부호표, 평균 2.24비트, O(n log n)",
   "최적성: 최소 빈도 두 문자 형제 보조정리(교환) + B(T)=B(T′)+f(x)+f(y)(최적 부분구조), H ≤ L < H+1",
   "스케줄링: EDD(역전 교환), SPT(인접 교환), 스미스 규칙, 회의실(깊이 하한 달성), 마감·이익 작업(매트로이드)",
   "실무: DEFLATE·HPACK 허프만, SCHED_DEADLINE EDF, kube-scheduler 필터·스코어 탐욕과 bin packing NP-hard, 디스케줄러 보완"
  ],
  "concl": "탐욕 응용은 목표 함수에 맞는 규칙과 증명을 짝지어야 하며, NP-hard 배치 문제에서는 탐욕을 빠른 1차 해로 쓰고 재배치·근사 보장으로 보완하는 것이 실무적이다.",
  "kw": [
   "허프만",
   "접두어 부호",
   "엔트로피",
   "교환 논증",
   "EDD",
   "SPT",
   "구간 분할",
   "bin packing",
   "쿠버네티스 스케줄러"
  ]
 },
 "rel": [
  "dt-greedy",
  "ap-compression",
  "ap-scheduling"
 ]
}
);
