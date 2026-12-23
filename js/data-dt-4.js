/* 알고리즘 코넬 노트 데이터 (dt4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dt-randomized",
 "s": "dt",
 "area": "확률·근사",
 "title": "확률 알고리즘",
 "kw": [
  "라스베이거스",
  "몬테카를로",
  "무작위 퀵 정렬",
  "밀러-라빈",
  "프레이발즈",
  "카거 최소 컷",
  "확률 증폭",
  "해시 DoS"
 ],
 "cues": [
  [
   "라스베이거스 알고리즘과 몬테카를로 알고리즘의 차이는?",
   "① 라스베이거스(Las Vegas): 답은 항상 정확, 실행 시간이 확률 변수(예: 무작위 퀵 정렬, 기대 O(n log n)). ② 몬테카를로(Monte Carlo): 실행 시간은 정해져 있고 답이 틀릴 확률이 있음(예: 밀러-라빈, 프레이발즈). ③ 검증기가 있으면 몬테카를로를 \"맞을 때까지 반복\"해 라스베이거스로 바꿀 수 있고, 라스베이거스는 시간 제한에서 끊으면 몬테카를로가 됨(마르코프 부등식)."
  ],
  [
   "무작위 퀵 정렬의 기대 비교 횟수가 약 2n ln n인 이유는?",
   "정렬 후 i번째·j번째 원소 zᵢ, zⱼ는 {zᵢ..zⱼ} 중 처음 뽑힌 피벗이 둘 중 하나일 때만 비교되므로 확률 2/(j−i+1). 지시 변수의 기대값 합(기대값의 선형성)으로 ∑∑ 2/(j−i+1) = 2(n+1)Hₙ − 4n ≈ 2n ln n ≈ 1.39 n log₂ n. 입력 분포 가정이 없으므로 \"모든 입력에 대해\" 기대 O(n log n)이고, 정렬된 입력 같은 적대적 입력이 통하지 않음."
  ],
  [
   "밀러-라빈 소수 판정의 원리와 오류 확률은?",
   "n−1 = 2ˢ·d로 쓰고 aᵈ, a²ᵈ, …를 보며 \"1의 비자명한 제곱근\"을 찾음. 소수면 반드시 aᵈ ≡ 1 또는 어떤 단계에서 −1이 나옴. 합성수에서 속이는 밑(강한 거짓 증인)은 전체의 1/4 이하(라빈 정리)이므로 독립 무작위 밑 k개면 오류 ≤ 4⁻ᵏ, 시간 O(k log³ n). 카마이클 수(561)는 페르마 검사는 속이지만 밀러-라빈은 못 속임. n < 3.3×10²⁴이면 처음 12개 소수 밑으로 결정적."
  ],
  [
   "프레이발즈 알고리즘은 무엇을 어떻게 검증하나?",
   "AB = C인지를 행렬 곱(O(n³) 또는 O(n^ω)) 없이 검사. 무작위 0/1 벡터 r로 A(Br)와 Cr을 비교, 행렬-벡터 곱 3번이라 O(n²). AB ≠ C면 한 라운드에 적발할 확률 ≥ 1/2이므로 k라운드 오류 ≤ 2⁻ᵏ. 단방향 오류(같다고 할 때만 틀릴 수 있음) 몬테카를로이며, \"계산보다 검증이 쉽다\"는 원리의 대표 사례."
  ],
  [
   "카거 최소 컷 알고리즘의 성공 확률과 반복 횟수는?",
   "무작위 간선을 골라 축약(contraction)하기를 정점 2개 남을 때까지 반복. 최소 컷 크기가 c면 간선 수 ≥ nc/2이므로 i번째 축약에서 컷 간선을 고를 확률 ≤ 2/(정점 수). 곱하면 한 번 성공 확률 ≥ 2/(n(n−1)) = 1/C(n,2). C(n,2)·ln n번 반복하면 실패 확률 ≤ (1−1/C)^(C ln n) ≤ 1/n. 개선판 카거-스타인은 O(n² log³ n)."
  ],
  [
   "확률 증폭과 의사난수 관련 실무 주의점은?",
   "① 증폭: 단방향 오류는 k회 반복해 하나라도 거부면 거부(오류 pᵏ), 양방향 오류(BPP)는 다수결과 체르노프 경계로 지수적 감소. ② 재현성: 테스트·시뮬레이션은 시드를 고정하고 기록. ③ 보안: 암호·토큰에는 CSPRNG(파이썬 secrets, /dev/urandom)를 써야 하며 메르센 트위스터는 출력 624개로 상태 복원 가능. ④ 해시 DoS 방어: 키 해시에 무작위 시드(SipHash, 해시 랜덤화)를 넣어 적대자가 충돌을 미리 만들 수 없게 함."
  ]
 ],
 "notes": "## 1. 정의와 분류\n- 확률 알고리즘(Randomized Algorithm): 실행 중 난수를 써서 분기하는 알고리즘. 확률은 **입력 분포가 아니라 알고리즘 내부 동전**에서 나오므로 \"모든 입력에 대해 기대 성능\"을 보장함(평균 분석과의 핵심 차이).\n- 쓰는 이유: ① 적대적 입력 무력화(퀵 정렬 피벗, 해시 시드) ② 더 단순·빠름(밀러-라빈, 프레이발즈) ③ 결정적 방법이 아직 없거나 느림(최소 컷, 다항식 항등 검사).\n\n| 구분 | 라스베이거스 | 몬테카를로 |\n|---|---|---|\n| 정답성 | 항상 정확 | 오류 확률 ε 존재 |\n| 시간 | 확률 변수(기대값으로 분석) | 결정적 상한 |\n| 예 | 무작위 퀵 정렬, quickselect, 트립 | 밀러-라빈, 프레이발즈, 카거 |\n| 복잡도 클래스 | ZPP | RP(단방향), BPP(양방향) |\n| 변환 | 시간 제한에서 끊으면 몬테카를로 | 검증기 있으면 반복해 라스베이거스 |\n\n## 2. 무작위 퀵 정렬 분석\n- 정렬 후 순위로 z₁ < … < zₙ. zᵢ와 zⱼ는 구간 {zᵢ…zⱼ}에서 **처음 뽑힌 피벗이 zᵢ 또는 zⱼ일 때만** 비교 → P = 2/(j−i+1).\n- 기대값의 선형성: E[C] = ∑ᵢ<ⱼ 2/(j−i+1) = 2(n+1)Hₙ − 4n ≈ 2n ln n ≈ 1.39 n log₂ n. 최악 O(n²)은 여전히 가능하지만 확률이 지수적으로 작음(고확률 O(n log n)).\n\n~~~python\nimport random, math\nrandom.seed(7)\n\ndef rqs_comparisons(a):\n    cnt, stack = 0, [a]\n    while stack:\n        arr = stack.pop()\n        if len(arr) <= 1:\n            continue\n        p = random.choice(arr)\n        cnt += len(arr) - 1          # 피벗과 나머지 원소 1회씩 비교\n        stack.append([x for x in arr if x < p])\n        stack.append([x for x in arr if x > p])\n    return cnt\n\ndef expected(n):\n    H = sum(1 / i for i in range(1, n + 1))\n    return 2 * (n + 1) * H - 4 * n\n\nfor n in (10, 100, 1000):\n    data = list(range(n))            # 정렬된 입력: 첫 원소 피벗이면 최악 n(n-1)/2\n    trials = 300 if n < 1000 else 60\n    avg = sum(rqs_comparisons(data) for _ in range(trials)) / trials\n    print(n, round(avg, 1), round(expected(n), 1), round(2 * n * math.log(n), 1))\n# → 10 24.5 24.4 46.1\n# → 100 645.8 647.9 921.0\n# → 1000 10881.8 10985.9 13815.5   (첫 원소 피벗이었다면 499500)\n~~~\n\n## 3. 밀러-라빈 소수 판정\n- 페르마 검사 aⁿ⁻¹ ≡ 1은 카마이클 수에 속음. 밀러-라빈은 소수 모듈로에서 x² ≡ 1의 해가 ±1뿐임을 이용해 aᵈ, a²ᵈ, … 수열을 검사.\n- 합성수의 강한 거짓 증인 ≤ 1/4 → 무작위 밑 k개 오류 ≤ 4⁻ᵏ. RSA 키 생성(OpenSSL 등)과 FIPS 186 계열 표준이 이 반복 검사를 씀. 결정적 다항 알고리즘 AKS(2002)가 있지만 실무는 밀러-라빈.\n\n~~~python\ndef strong_probable_prime(n, a):\n    d, s = n - 1, 0\n    while d % 2 == 0:\n        d //= 2; s += 1                # n-1 = 2^s · d\n    x = pow(a, d, n)\n    if x in (1, n - 1):\n        return True\n    for _ in range(s - 1):\n        x = x * x % n\n        if x == n - 1:\n            return True\n    return False                       # a 는 합성수의 증인(witness)\n\nDET = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)   # n < 3.3×10²⁴ 에서 결정적\n\ndef is_prime(n):\n    if n < 2:\n        return False\n    for p in DET:\n        if n % p == 0:\n            return n == p\n    return all(strong_probable_prime(n, a) for a in DET)\n\nN = 200_000\nsieve = bytearray([1]) * (N + 1); sieve[0] = sieve[1] = 0\nfor i in range(2, int(N ** 0.5) + 1):\n    if sieve[i]:\n        sieve[i * i::i] = bytearray(len(sieve[i * i::i]))\nassert all(is_prime(n) == bool(sieve[n]) for n in range(N + 1))   # 체와 전수 비교\n\nprint(pow(2, 560, 561) == 1, strong_probable_prime(561, 2))   # → True False (카마이클 수)\nprint(sum(strong_probable_prime(2047, a) for a in range(1, 2046)), '/ 2045')  # → 241 / 2045 ≈ 0.118 ≤ 1/4\nprint(strong_probable_prime(1373653, 2), strong_probable_prime(1373653, 3), is_prime(1373653))  # → True True False\nprint(is_prime(2**61 - 1), is_prime(2**61 + 1))               # → True False\n~~~\n\n## 4. 프레이발즈 검증과 카거 최소 컷\n- 프레이발즈: (AB − C)r = 0을 O(n²)로 검사, 틀리면 라운드당 ≥ 1/2로 적발.\n- 카거: 무작위 축약. 무작위 간선 순서로 유니온-파인드 합치기 = 균등 무작위 축약과 동치(크루스컬에 무작위 가중치).\n\n~~~python\nimport random, math\nrandom.seed(42)\nmatvec = lambda A, v: [sum(a * x for a, x in zip(row, v)) for row in A]\n\ndef freivalds(A, B, C, k):\n    for _ in range(k):\n        r = [random.randint(0, 1) for _ in range(len(A))]\n        if matvec(A, matvec(B, r)) != matvec(C, r):\n            return False               # 확실히 AB ≠ C\n    return True                        # 오류 확률 ≤ 2^-k\n\nn = 30\nA = [[random.randint(-5, 5) for _ in range(n)] for _ in range(n)]\nB = [[random.randint(-5, 5) for _ in range(n)] for _ in range(n)]\nC = [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]\nbad = [row[:] for row in C]; bad[17][3] += 1          # 원소 하나만 틀림\nprint(freivalds(A, B, C, 20), freivalds(A, B, bad, 20))   # → True False\nprint(sum(freivalds(A, B, bad, 1) for _ in range(2000)) / 2000)   # → 0.4895 (≤ 1/2)\n\ndef karger(edges, n):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    order = edges[:]; random.shuffle(order)\n    comps = n\n    for u, v in order:\n        if comps == 2:\n            break\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv; comps -= 1\n    return sum(find(u) != find(v) for u, v in edges)\n\nedges = [(i, j) for i in range(5) for j in range(i + 1, 5)]   # K5 두 개를 간선 2개로 연결\nedges += [(i + 5, j + 5) for i, j in edges] + [(0, 5), (1, 6)]\nruns = [karger(edges, 10) for _ in range(3000)]\nprint(min(runs), round(runs.count(2) / 3000, 3), round(2 / 90, 3))   # → 2 0.267 0.022\nT = math.ceil(45 * math.log(10))\nprint(T, round((1 - 1 / 45) ** T, 4))                         # → 104 0.0966 (≤ 1/n)\n~~~\n\n## 5. 실무 연결·최신 동향\n- 해시 DoS: 2011년 28C3 발표로 웹 플랫폼 해시 충돌 공격이 알려진 뒤 파이썬은 해시 랜덤화+SipHash(PEP 456)를 도입. 파이썬 3.13 실측 sys.hash_info.algorithm = siphash13. 자바 HashMap은 충돌 버킷을 트리로 바꿔 최악 O(log n).\n- 무작위 백오프(이더넷·TCP 재시도의 지터), 무작위 부하 분산(Power of Two Choices: 최대 부하 O(log log n)), 무작위 샘플링(HyperLogLog), 무작위 리더 선출 타임아웃(Raft) 모두 \"대칭 깨기·적대자 무력화\"용 무작위화.\n- 재현성: 테스트는 시드 고정, 보안은 CSPRNG. 같은 시드로 같은 결과를 내도록 로그에 시드를 남기는 것이 SRE 관점의 기본.\n\n> 기술사 포인트: \"정의(LV/MC) → 분석(지시 변수·기대값의 선형성, 오류 4⁻ᵏ) → 비교표 → 실무(해시 DoS·키 생성·백오프)\" 순서로 쓰고, 확률이 입력이 아니라 알고리즘에서 나온다는 점을 반드시 강조.",
 "sum": "확률 알고리즘은 내부 난수로 적대적 입력을 무력화하고 단순·고속화한다. 라스베이거스는 항상 정확하고 시간이 확률적(무작위 퀵 정렬 기대 2n ln n), 몬테카를로는 시간이 고정되고 오류가 있지만 반복으로 지수적으로 줄인다(밀러-라빈 4⁻ᵏ, 프레이발즈 2⁻ᵏ, 카거 C(n,2)ln n회 반복 시 실패 ≤ 1/n).",
 "essay": {
  "q": "확률 알고리즘(Randomized Algorithm)에 대하여 가. 라스베이거스와 몬테카를로 알고리즘 비교 나. 무작위 퀵 정렬의 기대 비교 횟수 분석 다. 밀러-라빈 소수 판정의 원리와 오류 확률 라. 실무 적용 사례와 의사난수 사용 시 유의점",
  "intro": "결정적 알고리즘의 최악 입력 문제를 내부 난수로 해결하며, 성능 보장이 입력 분포가 아닌 알고리즘의 동전에서 나온다는 점이 핵심",
  "body": [
   "LV(항상 정확·시간 확률적, ZPP) vs MC(시간 고정·오류 존재, RP/BPP) 비교표와 상호 변환(검증기 반복, 마르코프 부등식 절단)",
   "지시 변수 Xᵢⱼ, P(zᵢ와 zⱼ 비교) = 2/(j−i+1), 기대값의 선형성으로 2(n+1)Hₙ−4n ≈ 1.39 n log₂ n, 모든 입력에 대해 성립",
   "n−1 = 2ˢd, 1의 비자명 제곱근 탐지, 강한 거짓 증인 ≤ 1/4 → 오류 4⁻ᵏ, O(k log³ n), 카마이클 수 대응, 결정적 밑 집합과 AKS",
   "프레이발즈 O(n²) 검증, 카거 최소 컷과 확률 증폭, 해시 DoS 방어(SipHash·해시 랜덤화), CSPRNG vs 메르센 트위스터, 시드 고정 재현성"
  ],
  "concl": "오류 확률을 2⁻⁶⁴ 수준으로 낮추면 하드웨어 오류보다 작아 실무적으로 결정적과 동등하며, 보안 경계에서는 난수의 품질이 곧 안전성이라는 관점으로 설계해야 함",
  "kw": [
   "라스베이거스",
   "몬테카를로",
   "기대값의 선형성",
   "2n ln n",
   "밀러-라빈",
   "4⁻ᵏ",
   "프레이발즈",
   "카거",
   "확률 증폭"
  ]
 },
 "rel": [
  "fd-quick-sort",
  "fd-hashing",
  "ap-crypto"
 ]
},
{
 "id": "dt-approx",
 "s": "dt",
 "area": "확률·근사",
 "title": "근사 알고리즘",
 "kw": [
  "근사비",
  "정점 덮개 2-근사",
  "메트릭 TSP",
  "크리스토피데스",
  "집합 덮개 ln n",
  "FPTAS",
  "PCP 정리",
  "FFD"
 ],
 "cues": [
  [
   "근사 알고리즘과 근사비의 정의는?",
   "NP-hard 최적화 문제에서 다항 시간에 최적해에 대한 품질 보장이 있는 해를 내는 알고리즘. 근사비 ρ: 최소화는 ALG ≤ ρ·OPT, 최대화는 ALG ≥ OPT/ρ(또는 ALG ≥ ρ·OPT, ρ ≤ 1 표기)가 모든 입력에서 성립. 휴리스틱과 달리 최악 보장이 증명되어 있다는 점이 핵심이며, 증명은 보통 OPT의 하한(최소화)·상한(최대화)과 비교해 이루어짐."
  ],
  [
   "정점 덮개 2-근사 알고리즘과 증명은?",
   "극대 매칭 M을 찾아 양 끝점을 모두 선택. ① 매칭되지 않은 간선이 있다면 M이 극대가 아니므로 모든 간선이 덮임 ② 매칭 간선들은 끝점을 공유하지 않아 어떤 덮개든 간선마다 서로 다른 정점이 필요 → OPT ≥ |M| ③ ALG = 2|M| ≤ 2·OPT. 완전 이분 그래프 Kₙ,ₙ에서 2배가 실제로 나오므로 분석이 꽉 참. 고유 게임 추측(UGC) 하에서 2−ε 근사는 불가능."
  ],
  [
   "메트릭 TSP의 MST 2-근사와 크리스토피데스 1.5-근사 원리는?",
   "① MST 비용 ≤ OPT(투어에서 간선 하나 빼면 신장 트리) ② MST를 두 번 도는 오일러 순회 = 2·MST ③ 중복 정점을 건너뛰면 삼각 부등식으로 길이가 늘지 않음 → ≤ 2·OPT. 크리스토피데스: MST의 홀수 차수 정점에 최소 비용 완전 매칭(≤ OPT/2)을 더해 오일러 그래프를 만들고 지름길 처리 → ≤ 1.5·OPT. 삼각 부등식이 없는 일반 TSP는 P ≠ NP이면 어떤 상수 근사도 불가능."
  ],
  [
   "집합 덮개 탐욕 근사비가 ln n인 이유와 하한은?",
   "매번 아직 안 덮인 원소를 가장 많이 덮는 집합을 고름. 남은 원소 nₜ개는 OPT개 집합으로 덮이므로 그중 하나는 nₜ/OPT개 이상 덮음 → nₜ₊₁ ≤ nₜ(1 − 1/OPT), 따라서 OPT·ln n 단계 이내 종료(정확히는 Hₙ ≤ ln n + 1). Dinur-Steurer(2014)에 따라 P ≠ NP이면 (1−ε) ln n 근사 불가능이므로 탐욕이 사실상 최선."
  ],
  [
   "PTAS·FPTAS의 차이와 0/1 배낭 FPTAS 구성은?",
   "PTAS: 임의의 ε > 0에 대해 (1+ε) 근사, 시간은 n에 다항이지만 1/ε에는 지수 가능(예: O(n^(1/ε))). FPTAS: n과 1/ε 모두에 다항. 배낭 FPTAS: 가치를 K = εvmax/n으로 나눠 내림한 뒤 \"가치별 최소 무게\" DP를 O(n²·n/ε) = O(n³/ε)에 수행. 내림 오차 합 ≤ nK = εvmax ≤ ε·OPT이므로 ALG ≥ (1−ε)OPT. 강 NP-hard 문제는 P ≠ NP이면 FPTAS가 없음."
  ],
  [
   "근사 불가능성과 PCP 정리, 실무 빈 패킹 근사는?",
   "① PCP 정리(1992): NP = PCP(log n, 1), 증명의 상수 비트만 보고 검증 가능 → 갭 보존 환원으로 근사 하한 도출. ② 결과: MAX-3SAT 7/8+ε 불가(Håstad), 집합 덮개 (1−ε)ln n 불가, 메트릭 TSP 123/122 미만 불가(Karpinski 외). ③ 빈 패킹은 분할 문제 환원으로 절대 근사비 3/2 미만 불가, FFD는 11/9·OPT + 6/9 보장. 쿠버네티스 스케줄러의 MostAllocated 점수 전략, 노드 통합(consolidation)도 본질적으로 빈 패킹 근사."
  ]
 ],
 "notes": "## 1. 정의와 계층\n- 근사 알고리즘(Approximation Algorithm): NP-hard 최적화 문제에서 **다항 시간 + 최악 품질 보장(근사비 ρ)** 을 동시에 주는 알고리즘. 휴리스틱(메타휴리스틱)은 보장이 없다는 점에서 구별.\n- 증명 패턴: OPT를 직접 모르므로 **OPT의 하한**(최소화: 매칭 크기, MST, LP 완화, 부피 합)과 ALG를 비교.\n\n| 등급 | 의미 | 대표 문제 |\n|---|---|---|\n| FPTAS | (1+ε), n·1/ε 모두 다항 | 0/1 배낭, 부분집합 합(약 NP-hard) |\n| PTAS | (1+ε), 1/ε에는 지수 가능 | 유클리드 TSP(Arora), 고정 기계 수 스케줄링 |\n| APX(상수 근사) | 어떤 상수 ρ | 정점 덮개 2, 메트릭 TSP 1.5, MAX-3SAT 7/8 |\n| 로그 근사 | O(log n) | 집합 덮개 Hₙ |\n| 근사 불가 | 상수 근사도 P = NP 의미 | 일반 TSP, 최대 클리크(n^(1−ε)) |\n\n## 2. 정점 덮개 2-근사(극대 매칭)\n- 선택한 매칭 M의 간선들은 서로 소 → 어떤 덮개도 간선마다 다른 정점 필요 → OPT ≥ |M|, ALG = 2|M|.\n- \"최대 차수 정점 탐욕\"은 직관적이지만 근사비가 Θ(log n)까지 나빠짐 → 직관이 아니라 증명으로 고른다.\n\n~~~python\nimport random, itertools\nrandom.seed(3)\n\ndef vc_matching(n, edges):\n    cover = set()\n    for u, v in edges:                 # 양 끝이 모두 미선택인 간선 = 매칭에 추가\n        if u not in cover and v not in cover:\n            cover |= {u, v}\n    return cover\n\ndef vc_opt(n, edges):\n    for k in range(n + 1):\n        for S in itertools.combinations(range(n), k):\n            s = set(S)\n            if all(u in s or v in s for u, v in edges):\n                return k\n\nworst = 0\nfor _ in range(200):\n    n = random.randint(4, 11)\n    edges = [(u, v) for u in range(n) for v in range(u + 1, n) if random.random() < 0.35]\n    if not edges:\n        continue\n    alg, opt = len(vc_matching(n, edges)), vc_opt(n, edges)\n    assert opt <= alg <= 2 * opt       # 2-근사 보장을 전수 탐색 최적해와 비교\n    worst = max(worst, alg / opt)\nprint(round(worst, 2))                 # → 2.0\nedges = [(i, 3 + j) for i in range(3) for j in range(3)]   # K(3,3): 꽉 찬 예\nprint(len(vc_matching(6, edges)), vc_opt(6, edges))       # → 6 3\n~~~\n\n## 3. 메트릭 TSP와 집합 덮개\n- MST 2-근사: MST ≤ OPT, 전위 순회 + 지름길(삼각 부등식) ≤ 2·MST.\n- 크리스토피데스(1976): MST + 홀수 차수 정점의 최소 완전 매칭(≤ OPT/2) → 1.5. 2020년 Karlin·Klein·Oveis Gharan이 1.5 − 10⁻³⁶으로 처음 개선(실용성은 없음, 이론적 돌파).\n- 집합 덮개 탐욕: 남은 원소가 매 단계 (1 − 1/OPT)배 이하로 감소 → Hₙ 근사.\n\n~~~python\nimport random, math, itertools\nrandom.seed(11)\n\ndef tsp_opt(D):\n    n = len(D)\n    return min(sum(D[t[i]][t[i + 1]] for i in range(n))\n               for t in ((0,) + p + (0,) for p in itertools.permutations(range(1, n))))\n\ndef tsp_mst_2approx(D):\n    n = len(D)\n    in_tree, key, par = [False] * n, [math.inf] * n, [-1] * n\n    key[0] = 0\n    children = [[] for _ in range(n)]\n    for _ in range(n):                                  # 프림 O(n²)\n        u = min((k, i) for i, k in enumerate(key) if not in_tree[i])[1]\n        in_tree[u] = True\n        if par[u] >= 0:\n            children[par[u]].append(u)\n        for v in range(n):\n            if not in_tree[v] and D[u][v] < key[v]:\n                key[v], par[v] = D[u][v], u\n    mst = sum(D[par[v]][v] for v in range(1, n))\n    order, stack = [], [0]\n    while stack:                                        # 전위 순회 = 지름길 투어\n        u = stack.pop(); order.append(u)\n        stack.extend(reversed(children[u]))\n    tour = order + [0]\n    return sum(D[tour[i]][tour[i + 1]] for i in range(n)), mst\n\nworst = 0\nfor _ in range(30):\n    pts = [(random.random(), random.random()) for _ in range(8)]\n    D = [[math.dist(p, q) for q in pts] for p in pts]\n    alg, mst = tsp_mst_2approx(D)\n    opt = tsp_opt(D)\n    assert mst <= opt <= alg <= 2 * mst + 1e-9\n    worst = max(worst, alg / opt)\nprint(round(worst, 3))                  # → 1.257 (보장 2, 실측은 훨씬 좋음)\n\ndef greedy_set_cover(U, sets):\n    left, pick = set(U), []\n    while left:\n        i = max(range(len(sets)), key=lambda j: len(sets[j] & left))\n        pick.append(i); left -= sets[i]\n    return pick\n\nU = set(range(1, 15))\nsets = [set(range(1, 8)), set(range(8, 15)),               # 최적: 이 두 집합\n        {1, 2, 8, 9}, {3, 4, 5, 6, 10, 11, 12, 13}, {7, 14}]\nprint(greedy_set_cover(U, sets))       # → [3, 2, 4] (탐욕 3개, 최적 2개)\n~~~\n\n## 4. 배낭 FPTAS와 빈 패킹 FFD\n~~~python\nimport random, math\nrandom.seed(5)\n\ndef knap_exact(w, v, W):\n    dp = [0] * (W + 1)\n    for wi, vi in zip(w, v):\n        for c in range(W, wi - 1, -1):\n            dp[c] = max(dp[c], dp[c - wi] + vi)\n    return dp[W]\n\ndef knap_fptas(w, v, W, eps):\n    n = len(v); K = eps * max(v) / n\n    vs = [int(x // K) for x in v]       # 가치 축소·내림\n    V = sum(vs)\n    minw = [0] + [math.inf] * V         # minw[p] = 축소 가치 p 를 얻는 최소 무게\n    take = [[False] * (V + 1) for _ in range(n)]\n    for i in range(n):\n        for p in range(V, vs[i] - 1, -1):\n            if minw[p - vs[i]] + w[i] < minw[p]:\n                minw[p] = minw[p - vs[i]] + w[i]; take[i][p] = True\n    p = max(q for q in range(V + 1) if minw[q] <= W)\n    total = 0\n    for i in range(n - 1, -1, -1):      # 역추적\n        if take[i][p]:\n            total += v[i]; p -= vs[i]\n    return total\n\nfor eps in (0.5, 0.2, 0.05):\n    worst = 1.0\n    for _ in range(40):\n        w = [random.randint(1, 60) for _ in range(15)]\n        v = [random.randint(1, 1000) for _ in range(15)]\n        W = sum(w) // 3\n        opt, apx = knap_exact(w, v, W), knap_fptas(w, v, W, eps)\n        assert apx >= (1 - eps) * opt\n        worst = min(worst, apx / opt)\n    print(eps, 1 - eps, round(worst, 4))\n# → 0.5 0.5 0.9937 / 0.2 0.8 0.9994 / 0.05 0.95 1.0\n\ndef first_fit(items):\n    bins = []\n    for x in items:\n        for i, load in enumerate(bins):\n            if load + x <= 1 + 1e-12:\n                bins[i] += x; break\n        else:\n            bins.append(x)\n    return len(bins)\n\nitems = [round(random.uniform(0.1, 0.7), 2) for _ in range(200)]\nprint(math.ceil(sum(items)), first_fit(items), first_fit(sorted(items, reverse=True)))\n# → 79 84 80  (부피 하한, FF, FFD)\n~~~\n\n## 5. 실무 연결·최신 동향\n- 쿠버네티스: kube-scheduler의 NodeResourcesFit 점수 전략 MostAllocated는 빈 패킹 성향, LeastAllocated는 분산 성향. 노드 통합·클러스터 축소, VM 배치, 스토리지 샤드 배치는 다차원 빈 패킹 근사.\n- CDN·엣지 위치 선정은 시설 입지·k-center(2-근사, 2−ε 불가), 테스트 최소화·모니터링 커버리지는 집합 덮개.\n- 실무에서는 근사 알고리즘으로 초기해 → 지역 탐색·ILP 솔버로 개선하는 혼합이 일반적.\n\n> 기술사 포인트: 근사비 정의 → 대표 알고리즘별 \"OPT 하한과 비교하는 증명\" 한 줄 → 등급표(FPTAS·PTAS·APX) → 근사 불가능성(PCP) → 실무(빈 패킹·스케줄러) 순서. 증명 핵심 부등식을 꼭 적을 것.",
 "sum": "근사 알고리즘은 NP-hard 문제에 다항 시간과 최악 근사비 보장을 함께 준다. OPT 하한과 비교해 증명하며(정점 덮개 매칭 2, 메트릭 TSP MST 2·크리스토피데스 1.5, 집합 덮개 Hₙ, 배낭 FPTAS), PCP 정리로 더 나은 근사가 불가능함도 증명된다.",
 "essay": {
  "q": "근사 알고리즘(Approximation Algorithm)에 대하여 가. 근사비와 PTAS·FPTAS의 개념 나. 정점 덮개 2-근사와 메트릭 TSP 근사 알고리즘의 동작과 근사비 증명 다. 근사 불가능성 라. 클라우드 자원 배치(빈 패킹)에의 적용",
  "intro": "P ≠ NP 가정 아래 최적해를 포기하는 대신 다항 시간과 증명 가능한 품질 보장을 교환하는 설계 기법",
  "body": [
   "근사비 ρ 정의(최소화 ALG ≤ ρ·OPT), 휴리스틱과의 차이, FPTAS·PTAS·APX·로그 근사 등급표",
   "극대 매칭 기반 정점 덮개: OPT ≥ |M|, ALG = 2|M|, Kₙ,ₙ에서 꽉 참 / MST ≤ OPT, 오일러 순회+지름길(삼각 부등식) ≤ 2·OPT, 크리스토피데스 1.5",
   "집합 덮개 탐욕 Hₙ과 (1−ε)ln n 하한, 배낭 FPTAS O(n³/ε), PCP 정리와 갭 환원, 일반 TSP 상수 근사 불가",
   "FF·FFD(11/9·OPT+6/9), 절대비 3/2 하한, 쿠버네티스 MostAllocated·노드 통합, 다차원 빈 패킹과 실무 혼합 전략"
  ],
  "concl": "정확해에 집착하기보다 근사비와 실측 품질, 계산 시간을 함께 SLO로 정의하고 근사해를 초기해로 삼아 솔버로 개선하는 단계적 접근이 바람직함",
  "kw": [
   "근사비",
   "극대 매칭",
   "정점 덮개",
   "MST",
   "삼각 부등식",
   "크리스토피데스",
   "FPTAS",
   "PCP 정리",
   "FFD"
  ]
 },
 "rel": [
  "ap-np",
  "dt-dp-classic",
  "ap-mst"
 ]
},
{
 "id": "dt-online",
 "s": "dt",
 "area": "확률·근사",
 "title": "온라인 알고리즘과 경쟁 분석",
 "kw": [
  "경쟁비",
  "스키 대여",
  "페이징",
  "LRU",
  "벨라디 최적",
  "Move-to-Front",
  "온라인 빈 패킹",
  "적대자"
 ],
 "cues": [
  [
   "온라인 알고리즘과 경쟁비의 정의는?",
   "입력이 하나씩 도착하고 미래를 모른 채 즉시 되돌릴 수 없는 결정을 내리는 알고리즘. 경쟁비(Competitive Ratio) c: 모든 요청열 σ에 대해 ALG(σ) ≤ c·OPT(σ) + b(OPT는 전체 입력을 아는 오프라인 최적). 분포 가정 없는 최악 분석이며, 적대자(adversary)가 알고리즘을 보고 가장 나쁜 입력을 만든다고 가정. 무작위 알고리즘은 기대값으로 비교하며 망각형 적대자를 가정."
  ],
  [
   "스키 대여 문제의 최적 결정적·무작위 전략은?",
   "대여 1일 1, 구매 B. 결정적: 손익분기 전략(B−1일 대여 후 B일째 구매)은 최악 (B−1+B)/B = 2 − 1/B로 2-경쟁, 결정적 하한도 2 − 1/B로 최적. 무작위: 구매일 k를 (1−1/B)^(B−k)에 비례하는 확률로 뽑으면 기대 경쟁비 1/(1−(1−1/B)^B) → e/(e−1) ≈ 1.582. 실무 대응: 온디맨드 vs 예약 인스턴스, 스핀락 vs 블로킹(스핀 후 슬립), TCP 연결 유지 시간."
  ],
  [
   "페이징에서 LRU·FIFO가 k-경쟁인 이유와 하한은?",
   "① 상한: 요청열을 \"서로 다른 페이지 k개씩\" 국면(phase)으로 나누면 LRU는 국면당 폴트 ≤ k, OPT는 국면 경계마다 ≥ 1 → k-경쟁(Sleator-Tarjan 1985). ② 하한: 페이지 k+1개로 적대자가 항상 캐시에 없는 페이지를 요청하면 결정적 알고리즘은 매번 폴트, OPT는 k번에 1번 → 어떤 결정적 알고리즘도 k 미만 불가. ③ 무작위 마킹 알고리즘은 2Hₖ, 하한 Hₖ ≈ ln k. ④ LFU는 경쟁비가 유계가 아님."
  ],
  [
   "벨라디 최적(OPT/MIN) 알고리즘과 벨라디 이상은?",
   "OPT: 다음 사용 시점이 가장 먼 페이지를 축출하는 오프라인 최적(교환 논증으로 증명). 미래를 알아야 해서 실제로는 불가능하지만 캐시 정책 평가 기준선(트레이스 시뮬레이션)으로 씀. 벨라디 이상: FIFO는 캐시를 늘려도 폴트가 늘 수 있음(1,2,3,4,1,2,5,1,2,3,4,5에서 3프레임 9회, 4프레임 10회). LRU·OPT는 스택 알고리즘(포함 성질)이라 이상이 없음."
  ],
  [
   "리스트 갱신 문제에서 Move-to-Front가 2-경쟁인 이유는?",
   "접근 비용 = 위치. MTF는 접근한 원소를 맨 앞으로 이동. 포텐셜 Φ = MTF 리스트와 OPT 리스트 사이 역순쌍 수로 두고 분할상환 비용 ≤ 2·OPT 비용 − 1을 보임(Sleator-Tarjan). Transpose·Frequency Count는 경쟁적이지 않음. 응용: 자기 조직 리스트, BWT 다음 단계 MTF 변환(bzip2), 캐시 친화적 심볼 테이블."
  ],
  [
   "온라인 빈 패킹 결과와 오토스케일링 설계 연결은?",
   "① Next Fit 2-경쟁, First Fit·Best Fit 점근 1.7. ② 어떤 온라인 알고리즘도 점근 약 1.54 미만 불가(Balogh 외 2012). ③ 오프라인 FFD는 정렬 가능해 11/9. 설계 연결: 오토스케일링 축소는 스키 대여 구조(유휴 노드를 지금 줄일지 기다릴지)라 HPA 축소 안정화 창(기본 300초) 같은 히스테리시스가 손익분기 역할. 예측 보강 온라인 알고리즘(learning-augmented)은 예측이 좋으면 OPT에 가깝고 나빠도 경쟁비를 보장."
  ]
 ],
 "notes": "## 1. 정의와 경쟁 분석\n- 온라인 알고리즘(Online Algorithm): 요청 σ₁, σ₂, …가 차례로 오고 **미래를 모른 채 즉시·비가역적으로** 결정. 오프라인 최적 OPT는 전체 σ를 안다.\n- 경쟁비 c: 모든 σ에 대해 ALG(σ) ≤ c·OPT(σ) + b. 평균이 아닌 **최악·분포 무가정** 분석이며 \"적대자 게임\"으로 하한을 증명.\n- 무작위 알고리즘은 E[ALG(σ)] ≤ c·OPT(σ)로 정의, 적대자는 난수를 모르는 망각형(oblivious)으로 가정.\n\n| 문제 | 결정적 최적 | 무작위 | 비고 |\n|---|---|---|---|\n| 스키 대여 | 2 − 1/B (손익분기) | e/(e−1) ≈ 1.582 | 임대 vs 구매 |\n| 페이징(캐시 k) | k (LRU·FIFO), 하한 k | 2Hₖ(마킹), 하한 Hₖ | LFU는 비경쟁 |\n| 리스트 갱신 | MTF 2 | 1.6 수준 | Transpose 비경쟁 |\n| 빈 패킹 | FF 1.7, NF 2 | — | 하한 약 1.54 |\n\n## 2. 스키 대여(임대 vs 구매)\n- 손익분기 전략: 지금까지 낸 임대료가 구매가에 닿으면 산다. 최악은 \"산 직후 시즌 종료\" → (B−1) + B 대 OPT B.\n\n~~~python\nimport math\nB = 10                                   # 구매 가격(대여 1일 = 1)\ndef cost(k, d):                          # k일째 구매 전략, 시즌이 실제로 d일이면\n    return d if d < k else (k - 1) + B\nopt = lambda d: min(d, B)\n\nfor k in (1, 5, B, B + 1, 2 * B):\n    print(k, round(max(cost(k, d) / opt(d) for d in range(1, 5 * B)), 2))\n# → 1 10.0 / 5 2.8 / 10 1.9 / 11 2.0 / 20 2.9   (k = B 에서 최소 2 − 1/B)\n\nq = [(1 - 1 / B) ** (B - k) for k in range(1, B + 1)]   # 무작위 구매일 분포\np = [x / sum(q) for x in q]\nr = max(sum(pk * cost(k, d) for k, pk in zip(range(1, B + 1), p)) / opt(d) for d in range(1, 5 * B))\nprint(round(r, 4), round(1 / (1 - (1 - 1 / B) ** B), 4), round(math.e / (math.e - 1), 4))\n# → 1.5353 1.5353 1.582   (B → ∞ 이면 e/(e−1))\n~~~\n\n## 3. 페이징: LRU·FIFO·벨라디 OPT\n- 국면 분석: 서로 다른 페이지 k개를 담는 국면마다 LRU 폴트 ≤ k, OPT ≥ 1 → k-경쟁. 적대자는 k+1개 페이지 순환으로 하한 k를 만든다.\n- 이론(k배)과 실측(지역성 있으면 OPT 근접)의 차이 → 경쟁비는 최악 보증, 정책 비교는 트레이스 시뮬레이션으로.\n\n~~~python\nfrom collections import OrderedDict, deque\nimport random\n\ndef lru(seq, k):\n    cache, f = OrderedDict(), 0\n    for x in seq:\n        if x in cache:\n            cache.move_to_end(x)\n        else:\n            f += 1\n            if len(cache) == k:\n                cache.popitem(last=False)          # 가장 오래 전에 쓴 페이지\n            cache[x] = True\n    return f\n\ndef fifo(seq, k):\n    cache, q, f = set(), deque(), 0\n    for x in seq:\n        if x not in cache:\n            f += 1\n            if len(cache) == k:\n                cache.discard(q.popleft())\n            cache.add(x); q.append(x)\n    return f\n\ndef belady(seq, k):                                # 오프라인 최적: 다음 사용이 가장 먼 페이지 축출\n    cache, f = set(), 0\n    for i, x in enumerate(seq):\n        if x in cache:\n            continue\n        f += 1\n        if len(cache) == k:\n            nxt = lambda y: next((j for j in range(i + 1, len(seq)) if seq[j] == y), math.inf)\n            cache.discard(max(cache, key=nxt))\n        cache.add(x)\n    return f\n\nimport math\nt = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]\nprint(fifo(t, 3), lru(t, 3), belady(t, 3))         # → 15 12 9\nadv = [i % 5 for i in range(400)]                   # k=4, 페이지 5개 순환(적대적)\nprint(lru(adv, 4), belady(adv, 4))                  # → 400 103 (비율 ≈ k)\nb = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]\nprint(fifo(b, 3), fifo(b, 4), lru(b, 3), lru(b, 4)) # → 9 10 10 8 (FIFO 벨라디 이상)\nrandom.seed(0)\nhot = [random.randrange(20) if random.random() < 0.8 else random.randrange(20, 500) for _ in range(5000)]\nprint(fifo(hot, 32), lru(hot, 32), belady(hot, 32)) # → 1891 1287 864\n~~~\n\n## 4. 리스트 갱신(MTF)과 온라인 빈 패킹\n~~~python\nimport random, math\nrandom.seed(2)\n\ndef mtf_cost(init, reqs):\n    L, c = list(init), 0\n    for x in reqs:\n        i = L.index(x); c += i + 1\n        L.insert(0, L.pop(i))             # 접근한 원소를 맨 앞으로\n    return c\n\ndef static_cost(order, reqs):\n    pos = {x: i + 1 for i, x in enumerate(order)}\n    return sum(pos[x] for x in reqs)\n\nitems = list('abcdefghij')\nreqs = [random.choice('ab') for _ in range(500)] + [random.choice('ij') for _ in range(500)]\nfreq_order = sorted(items, key=lambda x: -reqs.count(x))\nprint(mtf_cost(items, reqs), static_cost(items, reqs), static_cost(freq_order, reqs))\n# → 1510 5505 2453  (국면이 바뀌면 MTF 가 빈도순 고정 리스트보다도 유리)\n\ndef next_fit(xs):\n    bins, load = 1, 0.0\n    for x in xs:\n        if load + x > 1 + 1e-12:\n            bins += 1; load = 0.0\n        load += x\n    return bins\n\ndef first_fit(xs):\n    loads = []\n    for x in xs:\n        for i, l in enumerate(loads):\n            if l + x <= 1 + 1e-12:\n                loads[i] += x; break\n        else:\n            loads.append(x)\n    return len(loads)\n\nxs = [0.5, 0.01] * 100                    # NF 를 2배 가까이 나쁘게 만드는 입력\nprint(next_fit(xs), first_fit(xs), math.ceil(round(sum(xs), 9)))   # → 100 51 51\n~~~\n\n## 5. 실무 연결·최신 동향\n- 캐시: 리눅스 페이지 캐시는 active/inactive 2-리스트 LRU 근사, 6.1부터 MGLRU(다세대 LRU) 병합. Redis는 키 샘플링 기반 근사 LRU·LFU, Caffeine은 W-TinyLFU. 모두 \"LRU의 스캔 취약성\"을 보완.\n- 오토스케일링: 축소 결정은 스키 대여 구조 → HPA behavior.scaleDown 안정화 창(기본 300초)이 손익분기 대기 역할. 예약 인스턴스·세이빙스 플랜 구매도 임대 vs 구매.\n- 예측 보강 온라인 알고리즘(Lykouris·Vassilvitskii 2018, Purohit 외 2018): ML 예측이 정확하면 OPT 근접(일관성), 틀려도 경쟁비 보장(강건성).\n\n> 기술사 포인트: 경쟁비 정의 → 스키 대여(2−1/B, e/(e−1)) → 페이징 k-경쟁 증명(국면)·하한(적대자) → 벨라디 OPT 기준선 → 오토스케일링·캐시 정책 설계로 연결. \"평균이 아닌 최악 보증\"임을 명시.",
 "sum": "온라인 알고리즘은 미래를 모른 채 비가역 결정을 내리며 경쟁비(ALG ≤ c·OPT + b)로 최악 성능을 보장한다. 스키 대여 손익분기 2−1/B·무작위 e/(e−1), 페이징 LRU·FIFO k-경쟁(하한 k), MTF 2-경쟁이 대표이며 벨라디 OPT는 캐시 정책 평가 기준선이다.",
 "essay": {
  "q": "온라인 알고리즘(Online Algorithm)에 대하여 가. 경쟁비(Competitive Ratio)의 개념 나. 스키 대여 문제의 결정적·무작위 전략과 경쟁비 다. 페이징 알고리즘(LRU, FIFO, 벨라디 OPT)의 경쟁 분석 라. 클라우드 오토스케일링·캐시 정책 설계에의 시사점",
  "intro": "입력 전체를 알 수 없는 실시간 의사결정 문제를 오프라인 최적과의 최악 비율로 평가하는 분석 체계",
  "body": [
   "온라인 vs 오프라인, 경쟁비 정의(ALG ≤ c·OPT + b), 적대자 모델(망각형·적응형), 평균 분석과의 차이",
   "손익분기 전략 2−1/B와 결정적 하한, 무작위 구매일 분포로 e/(e−1) ≈ 1.582, 예약 인스턴스·스핀락 대응",
   "LRU·FIFO k-경쟁(국면 분석), 적대자 k+1 페이지 순환 하한, 마킹 2Hₖ·하한 Hₖ, 벨라디 OPT와 FIFO 벨라디 이상, 스택 성질",
   "MTF 2-경쟁, 온라인 빈 패킹(FF 1.7, 하한 약 1.54), HPA 축소 안정화 창, MGLRU·W-TinyLFU, 예측 보강 알고리즘"
  ],
  "concl": "경쟁비는 최악 보증의 하한선이고 실제 정책 선택은 트레이스 기반 시뮬레이션과 함께 해야 하며, 예측을 쓰되 강건성을 보장하는 예측 보강 설계가 실무의 방향",
  "kw": [
   "경쟁비",
   "적대자",
   "스키 대여",
   "2−1/B",
   "e/(e−1)",
   "LRU",
   "k-경쟁",
   "벨라디",
   "Move-to-Front"
  ]
 },
 "rel": [
  "ap-scheduling",
  "fd-amortized",
  "dt-randomized"
 ]
},
{
 "id": "dt-parallel",
 "s": "dt",
 "area": "확률·근사",
 "title": "병렬·분산 알고리즘 설계",
 "kw": [
  "PRAM",
  "work-span",
  "브렌트 정리",
  "암달 법칙",
  "구스타프슨 법칙",
  "블렐로크 스캔",
  "작업 훔치기",
  "all-reduce"
 ],
 "cues": [
  [
   "PRAM 모델과 그 변형은?",
   "공유 메모리를 동기적으로 접근하는 p개 프로세서의 이상화 모델(통신·동기화 비용 0). 동시 접근 규칙에 따라 EREW(배타 읽기·쓰기), CREW(동시 읽기·배타 쓰기), CRCW(동시 쓰기 허용: common·arbitrary·priority)로 나뉨. 알고리즘의 \"본질적 병렬성\"을 보기 좋지만 메모리 계층·통신 지연을 무시하므로 실무는 BSP·LogP·α-β 통신 모델로 보완."
  ],
  [
   "work-span 모델과 브렌트 정리는?",
   "T₁(work) = 전체 연산 수(1개 프로세서 시간), T∞(span) = 임계 경로 길이(무한 프로세서 시간). 작업 법칙 Tₚ ≥ T₁/p, 스팬 법칙 Tₚ ≥ T∞. 브렌트 정리: 욕심쟁이(greedy) 스케줄러는 Tₚ ≤ T₁/p + T∞이므로 최적의 2배 이내. 병렬성 T₁/T∞보다 p가 충분히 작으면 거의 선형 가속. 설계 목표: work 효율(T₁이 순차 최선과 같은 차수) + 작은 span(polylog)."
  ],
  [
   "암달 법칙과 구스타프슨 법칙의 차이는?",
   "암달(1967): 문제 크기 고정, 병렬 가능 비율 f일 때 S = 1/((1−f) + f/N), 상한 1/(1−f)(f = 0.95면 20배). 구스타프슨(1988): 프로세서가 늘면 문제도 키움(시간 고정), S = (1−f) + fN으로 거의 선형. 강한 확장(strong scaling) vs 약한 확장(weak scaling)에 대응. 실무 함의: 직렬 구간(락, 단일 리더, 집계)을 줄이는 것이 노드 추가보다 중요."
  ],
  [
   "블렐로크 병렬 prefix sum(스캔)의 동작과 복잡도는?",
   "① 상향(up-sweep): 이진 트리로 부분합을 쌓음, 단계 d마다 x[i] += x[i−d] ② 루트를 0(항등원)으로 ③ 하향(down-sweep): 왼쪽 자식에 부모 값, 오른쪽 자식에 부모+원래 왼쪽 값. work 2(n−1) = O(n)으로 순차와 같은 차수(work 효율), span 2log₂ n = O(log n). 결합 법칙만 있으면 어떤 연산에도 적용(최댓값, 행렬 곱, 상태 전이). 응용: 기수 정렬 분산, 스트림 압축, 병렬 할당."
  ],
  [
   "포크-조인과 작업 훔치기 스케줄러의 원리는?",
   "포크-조인: 분할정복 재귀를 spawn/sync로 병렬화. 작업 훔치기(work stealing): 각 워커가 자기 덱(deque) 아래에서 push/pop, 할 일이 없는 워커가 무작위 희생자의 덱 위에서 훔침. 기대 시간 T₁/p + O(T∞)(Blumofe-Leiserson), 훔치기 횟수 O(p·T∞)라 통신이 적고 지역성이 좋음. 구현: Cilk, 자바 ForkJoinPool, 러스트 Rayon, Go 런타임 스케줄러."
  ],
  [
   "링 all-reduce의 통신 비용과 분산 학습 연결은?",
   "p개 노드가 각자 크기 n 벡터의 합을 모두 받는 연산. 링: 벡터를 p조각으로 나눠 reduce-scatter p−1단계 + all-gather p−1단계. 노드당 송신량 2(p−1)/p·n으로 p와 거의 무관(대역폭 최적), 지연은 2(p−1)α. 시간 ≈ 2(p−1)α + 2(p−1)/p·nβ(α-β 모델). 트리·계층형은 지연 O(log p). 데이터 병렬 딥러닝의 기울기 동기화(NCCL)가 대표 사례이며 MapReduce·BSP의 셔플·장벽 비용과 같은 계열."
  ]
 ],
 "notes": "## 1. 모델: PRAM·work-span·BSP\n- PRAM: 공유 메모리·동기식·통신 비용 0의 이상 모델(EREW/CREW/CRCW). 알고리즘의 본질적 병렬성 분석용.\n- work-span(DAG 모델): T₁ = 전체 연산(work), T∞ = 임계 경로(span), 병렬성 = T₁/T∞. 작업 법칙 Tₚ ≥ T₁/p, 스팬 법칙 Tₚ ≥ T∞.\n- 브렌트 정리: 욕심쟁이 스케줄 Tₚ ≤ T₁/p + T∞ → max(하한) 대비 2배 이내.\n- BSP(Valiant): 초단계(superstep) = 지역 계산 + 통신 + 장벽. 비용 w + g·h + l. MapReduce·Pregel·Spark 스테이지가 이 구조.\n\n| 알고리즘 | work T₁ | span T∞ | 비고 |\n|---|---|---|---|\n| 병렬 합(리덕션) | O(n) | O(log n) | 결합 법칙 |\n| 블렐로크 스캔 | O(n) | O(log n) | work 효율 |\n| 합병 정렬(순차 합병) | O(n log n) | O(n) | 병렬성 O(log n)뿐 |\n| 합병 정렬(병렬 합병) | O(n log n) | O(log³ n) | CLRS P-MERGE-SORT |\n| 링 all-reduce(노드당) | 2(p−1)/p·n 송신 | 2(p−1) 단계 | 대역폭 최적 |\n\n## 2. 욕심쟁이 스케줄과 브렌트 정리 검증\n- 매 단계 준비된 작업을 최대 p개 실행. 무작위 DAG에서 하한 max(T₁/p, T∞) ≤ Tₚ ≤ T₁/p + T∞ 확인.\n\n~~~python\nimport random\nrandom.seed(4)\n\ndef random_dag(n, p_edge=0.08):\n    preds = [[] for _ in range(n)]          # i → j (i < j) 만 → 사이클 없음\n    for j in range(n):\n        for i in range(j):\n            if random.random() < p_edge:\n                preds[j].append(i)\n    return preds\n\ndef span(preds):\n    depth = []\n    for ps in preds:\n        depth.append(1 + max((depth[i] for i in ps), default=0))\n    return max(depth)                        # T∞ = 임계 경로 길이\n\ndef greedy_schedule(preds, p):\n    n = len(preds); done = [False] * n; t = 0; left = n\n    while left:\n        ready = [j for j in range(n) if not done[j] and all(done[i] for i in preds[j])]\n        for j in ready[:p]:\n            done[j] = True\n        left -= min(p, len(ready)); t += 1\n    return t\n\nG = random_dag(300)\nT1, Tinf = len(G), span(G)\nprint(T1, Tinf, round(T1 / Tinf, 1))         # → 300 38 7.9\nfor p in (1, 4, 8, 64):\n    Tp = greedy_schedule(G, p)\n    assert max(T1 / p, Tinf) <= Tp <= T1 / p + Tinf\n    print(p, Tp, round(T1 / p + Tinf, 1))\n# → 1 300 338.0 / 4 75 113.0 / 8 39 75.5 / 64 38 42.7  (p > 병렬성이면 T∞ 에 막힘)\n~~~\n\n## 3. 블렐로크 스캔 단계 추적\n~~~python\nimport itertools, random\n\ndef blelloch_scan(a, trace=False):\n    x = list(a); n = len(x); work = span = 0   # n 은 2의 거듭제곱 가정\n    d = 1\n    while d < n:                                # up-sweep\n        idx = range(2 * d - 1, n, 2 * d)\n        for i in idx:                           # 같은 단계 i 들은 독립 → 병렬\n            x[i] += x[i - d]\n        work += len(idx); span += 1\n        if trace: print('up  ', d, x)\n        d *= 2\n    x[n - 1] = 0\n    d = n // 2\n    while d >= 1:                               # down-sweep\n        idx = range(2 * d - 1, n, 2 * d)\n        for i in idx:\n            x[i - d], x[i] = x[i], x[i] + x[i - d]\n        work += len(idx); span += 1\n        if trace: print('down', d, x)\n        d //= 2\n    return x, work, span\n\nres, W, S = blelloch_scan([3, 1, 7, 0, 4, 1, 6, 3], trace=True)\n# → up   1 [3, 4, 7, 7, 4, 5, 6, 9]\n# → up   2 [3, 4, 7, 11, 4, 5, 6, 14]\n# → up   4 [3, 4, 7, 11, 4, 5, 6, 25]\n# → down 4 [3, 4, 7, 0, 4, 5, 6, 11]\n# → down 2 [3, 0, 7, 4, 4, 11, 6, 16]\n# → down 1 [0, 3, 4, 11, 11, 15, 16, 22]\nprint(W, S)                                     # → 14 6\nrandom.seed(0)\nfor n in (1024, 2**16):\n    a = [random.randint(0, 9) for _ in range(n)]\n    r, W, S = blelloch_scan(a)\n    assert r == [0] + list(itertools.accumulate(a))[:-1]\n    print(n, W, S)            # → 1024 2046 20 / 65536 131070 32  (work 2(n−1), span 2log₂ n)\n~~~\n\n## 4. 암달·구스타프슨과 링 all-reduce\n~~~python\namdahl = lambda f, N: 1 / ((1 - f) + f / N)     # 문제 크기 고정(강한 확장)\ngustafson = lambda f, N: (1 - f) + f * N         # 시간 고정·문제 확대(약한 확장)\nfor N in (8, 64, 1024):\n    print(N, round(amdahl(0.95, N), 1), round(gustafson(0.95, N), 1))\n# → 8 5.9 7.6 / 64 15.4 60.8 / 1024 19.6 972.8   (암달 상한 1/(1−f) = 20)\n\ndef ring_allreduce(data):\n    p = len(data); c = len(data[0]) // p\n    buf = [list(v) for v in data]; sent = [0] * p\n    chunk = lambda k: range(k * c, (k + 1) * c)\n    for phase in ('reduce-scatter', 'all-gather'):\n        for step in range(p - 1):\n            msgs = []\n            for r in range(p):\n                k = (r - step) % p if phase == 'reduce-scatter' else (r + 1 - step) % p\n                msgs.append(((r + 1) % p, k, [buf[r][i] for i in chunk(k)]))\n                sent[r] += c\n            for dst, k, vals in msgs:           # 모든 노드가 동시에 이웃에게 한 조각 전송\n                for i, v in zip(chunk(k), vals):\n                    buf[dst][i] = buf[dst][i] + v if phase == 'reduce-scatter' else v\n    return buf, sent\n\np, n = 4, 8\ndata = [[r * 10 + i for i in range(n)] for r in range(p)]\nout, sent = ring_allreduce(data)\nassert all(v == [sum(col) for col in zip(*data)] for v in out)\nprint(out[0], sent[0], 2 * (p - 1) * n // p)    # → [60, 64, 68, 72, 76, 80, 84, 88] 12 12\n~~~\n\n## 5. 실무 연결·최신 동향\n- 포크-조인·작업 훔치기: 자바 ForkJoinPool(parallel stream), 러스트 Rayon, Go 런타임(P별 실행 큐 + 훔치기), Cilk. 기대 T₁/p + O(T∞).\n- GPU SIMT: NVIDIA 워프 32스레드가 같은 명령을 실행 → 분기 발산 시 직렬화, 병합(coalesced) 메모리 접근이 성능의 핵심. 스캔·리덕션이 GPU 기본 프리미티브.\n- 분산: MapReduce(2004)·Spark는 BSP형(셔플 = 통신, 스테이지 경계 = 장벽). 딥러닝 데이터 병렬은 NCCL의 링·트리 all-reduce로 기울기 동기화, 큰 클러스터는 계층형(노드 내 NVLink, 노드 간 네트워크).\n- SRE 관점: 꼬리 지연(straggler)이 span을 결정 → 백업 작업(speculative execution), 장벽 최소화, 직렬 구간(전역 락·단일 리더) 제거가 노드 추가보다 효과적(암달).\n\n> 기술사 포인트: 모델(PRAM·work-span·BSP) → 성능 법칙(브렌트·암달·구스타프슨) → 핵심 프리미티브(스캔·병렬 합병) → 스케줄링(작업 훔치기) → 통신(링 all-reduce 2(p−1)/p·n) 순서로 쓰고, work 효율과 span을 수치로 제시.",
 "sum": "병렬 알고리즘은 work T₁과 span T∞로 분석하며 욕심쟁이 스케줄은 Tₚ ≤ T₁/p + T∞(브렌트)를 보장한다. 암달은 직렬 비율의 한계를, 구스타프슨은 문제 확대 시 확장성을 말하며, 블렐로크 스캔(work O(n), span O(log n))·작업 훔치기·링 all-reduce(노드당 2(p−1)/p·n)가 실무 핵심 프리미티브다.",
 "essay": {
  "q": "병렬 알고리즘 설계에 대하여 가. PRAM과 work-span 모델, 브렌트 정리 나. 암달 법칙과 구스타프슨 법칙 비교 다. 병렬 prefix sum(블렐로크 스캔)의 동작 과정과 복잡도 라. 분산 환경의 통신 비용과 링 all-reduce",
  "intro": "멀티코어·GPU·클러스터가 기본인 환경에서 알고리즘의 성능은 연산량뿐 아니라 임계 경로와 통신량으로 결정된다는 관점",
  "body": [
   "PRAM(EREW/CREW/CRCW), DAG 기반 T₁·T∞·병렬성, 작업·스팬 법칙, 브렌트 Tₚ ≤ T₁/p + T∞, work 효율 설계 원칙",
   "암달 S = 1/((1−f)+f/N)·상한 1/(1−f) vs 구스타프슨 S = (1−f)+fN, 강한·약한 확장, 직렬 구간 제거의 중요성",
   "up-sweep/down-sweep 단계별 배열 추적, work 2(n−1)·span 2log₂ n, 결합 법칙 일반화와 응용(기수 정렬·스트림 압축)",
   "포크-조인·작업 훔치기(T₁/p + O(T∞)), BSP·MapReduce, α-β 모델, 링 all-reduce 2(p−1)/p·n과 트리·계층형, GPU SIMT"
  ],
  "concl": "프로세서를 늘리기 전에 span과 직렬 구간, 통신량을 먼저 줄이는 설계가 확장성의 핵심이며 꼬리 지연 관리가 실제 성능을 좌우함",
  "kw": [
   "PRAM",
   "work",
   "span",
   "브렌트 정리",
   "암달",
   "구스타프슨",
   "블렐로크 스캔",
   "작업 훔치기",
   "all-reduce"
  ]
 },
 "rel": [
  "dt-divide",
  "ap-consensus",
  "ap-distributed"
 ]
}
);
