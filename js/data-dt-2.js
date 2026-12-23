/* 알고리즘 코넬 노트 데이터 (dt2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dt-dp",
 "s": "dt",
 "area": "동적계획법",
 "title": "동적계획법의 원리",
 "kw": [
  "최적 부분구조",
  "중복 부분문제",
  "벨만 최적성 원리",
  "메모이제이션",
  "타뷸레이션",
  "상태·전이",
  "해 복원",
  "최장 증가 부분수열"
 ],
 "cues": [
  [
   "동적계획법을 적용하기 위한 두 조건과, 각 조건이 깨지는 예는?",
   "① 최적 부분구조: 최적해가 부분문제의 최적해로 구성됨. 단순 경로 최장 경로는 부분 경로들이 정점을 공유할 수 있어 결합이 안 되므로 깨짐 ② 중복 부분문제: 서로 다른 부분문제 수가 다항이고 반복 등장함. 합병 정렬처럼 부분문제가 서로 겹치지 않으면 저장해도 이득이 없어 분할정복이 맞음."
  ],
  [
   "벨만 최적성 원리를 한 문장으로 말하고 DP와의 관계를 설명하면?",
   "최적 정책은 첫 결정이 무엇이든 나머지 결정이 그 결과 상태에 대해 다시 최적 정책을 이룬다는 원리임. 이 원리가 성립하므로 상태 s의 최적값을 \"한 단계 결정 + 다음 상태의 최적값\"의 최솟값/최댓값으로 쓰는 점화식(벨만 방정식)이 정당화됨."
  ],
  [
   "DP 설계 5단계는?",
   "① 상태 정의(dp[i]가 무엇을 뜻하는가) ② 전이 점화식 ③ 기저 조건 ④ 계산 순서(부분문제 DAG의 위상 순서) ⑤ 답 위치와 해 복원(선택 기록 prev[] 역추적). 복잡도는 상태 수 × 상태당 전이 비용으로 계산함."
  ],
  [
   "메모이제이션과 타뷸레이션은 언제 각각 고르는가?",
   "메모이제이션(하향식)은 필요한 상태만 계산하므로 상태 공간이 희소하거나 계산 순서를 정하기 어려울 때 유리하지만 재귀 호출 오버헤드와 깊이 한계(파이썬 기본 1000)가 있음. 타뷸레이션(상향식)은 모든 상태를 반복문으로 채워 오버헤드가 작고 캐시 지역성이 좋으며 롤링 배열로 공간을 줄이기 쉬워 조밀한 대규모 문제에 맞음."
  ],
  [
   "LIS를 O(n log n)에 푸는 원리와 흔한 오해는?",
   "tails[L] = 길이 L+1인 증가 부분수열의 가능한 최소 끝값으로 유지하면 tails가 항상 엄격 증가하므로 각 원소의 자리를 이진 탐색으로 찾음(n번 × O(log n)). tails 배열 자체는 실제 LIS가 아니므로, 수열을 복원하려면 각 원소의 앞 원소 인덱스(prev)를 따로 기록해야 함. 비교 모델 하한도 Ω(n log n)임."
  ],
  [
   "단순 재귀 피보나치가 지수 시간인 이유와 DP 후 복잡도는?",
   "호출 트리에서 같은 부분문제가 반복 계산되어 호출 수가 2F(n+1)−1 = Θ(φⁿ), φ≈1.618이 됨(n=30이면 약 269만 번). 메모이제이션 또는 상향식 표로 서로 다른 부분문제 n+1개만 한 번씩 계산하면 O(n) 시간, 롤링으로 O(1) 공간."
  ]
 ],
 "notes": "## 1. 정의와 적용 조건\n- 동적계획법(Dynamic Programming): 문제를 부분문제로 나누고 각 부분문제의 답을 **한 번만 계산해 표에 저장·재사용**하는 설계 기법. 벨만(R. Bellman)이 1950년대 다단계 의사결정 최적화에서 이름 붙임(programming = 계획표 채우기).\n- 적용 조건: ① **최적 부분구조**(최적해 ⊃ 부분문제의 최적해) ② **중복 부분문제**(서로 다른 부분문제 수가 다항이고 반복 등장).\n- 벨만 최적성 원리: 최적 정책의 나머지 결정은 그 결과 상태에서도 최적 → \"현재 결정 + 다음 상태의 최적값\" 점화식이 정당.\n- 최적 부분구조가 깨지는 예: 단순 경로 최장 경로(부분 경로가 정점을 공유하면 결합 불가). 최단 경로는 성립.\n\n## 2. 설계 절차와 복잡도 계산\n| 단계 | 할 일 | LIS 예 |\n|---|---|---|\n| ① 상태 | dp[i]의 의미 | a[i]로 끝나는 LIS 길이 |\n| ② 전이 | 점화식 | dp[i] = 1 + max{dp[j] : j<i, a[j]<a[i]} |\n| ③ 기저 | 가장 작은 부분문제 | dp[i] ≥ 1 |\n| ④ 순서 | 의존하는 칸을 먼저 | i 오름차순 |\n| ⑤ 답·복원 | 답 위치, 선택 기록 | max dp[i], prev[] 역추적 |\n\n- 복잡도 = **상태 수 × 상태당 전이 비용**: LIS n×O(n)=O(n²), 격자 경로 RC×O(1), 0/1 배낭 nW×O(1).\n- 부분문제 의존 관계는 DAG → DP = DAG 위 최단/최장 경로. 의존에 사이클이 있으면 위상 순서가 없어 반복 완화(벨만-포드)나 가치 반복으로 풂.\n\n## 3. 하향식 vs 상향식\n| 항목 | 메모이제이션(하향식) | 타뷸레이션(상향식) |\n|---|---|---|\n| 구현 | 재귀 + 캐시 | 반복문 + 표 |\n| 계산 범위 | 필요한 상태만 | 모든 상태 |\n| 계산 순서 | 재귀가 자동 결정 | 직접 설계 |\n| 오버헤드 | 호출·해시 비용, 깊이 한계 | 작음, 캐시 지역성 좋음 |\n| 공간 최적화 | 어려움 | 롤링 배열로 쉬움 |\n| 적합 | 희소 상태 공간, 복잡한 순서 | 조밀한 대규모 표 |\n\n~~~python\nfrom functools import lru_cache\ncalls = 0\ndef fib_naive(n):\n    global calls; calls += 1\n    return n if n < 2 else fib_naive(n-1) + fib_naive(n-2)\nmemo_calls = 0\n@lru_cache(maxsize=None)\ndef fib_memo(n):\n    global memo_calls; memo_calls += 1\n    return n if n < 2 else fib_memo(n-1) + fib_memo(n-2)\ndef fib_tab(n):\n    a, b = 0, 1                  # 상태 2개만 유지(롤링) → O(1) 공간\n    for _ in range(n):\n        a, b = b, a + b\n    return a\nprint(fib_naive(30), calls)        # → 832040 2692537  (2F(31)-1번 호출)\nprint(fib_memo(30), memo_calls)    # → 832040 31\nprint(fib_tab(90))                 # → 2880067194370816120\n~~~\n\n## 4. 표 채우기와 해 복원 추적\n격자에서 오른쪽·아래로만 움직이는 최소 비용 경로: dp[i][j] = g[i][j] + min(위, 왼쪽).\n\n~~~python\ng = [[1, 3, 1, 2],\n     [1, 5, 1, 9],\n     [4, 2, 1, 1]]\nR, C = len(g), len(g[0]); INF = float('inf')\ndp = [[INF] * C for _ in range(R)]\nfor i in range(R):                       # 행 우선 → 위·왼쪽 칸이 먼저 채워짐\n    for j in range(C):\n        best = 0 if i == j == 0 else min(dp[i-1][j] if i else INF, dp[i][j-1] if j else INF)\n        dp[i][j] = g[i][j] + best\nfor row in dp:\n    print(row)\n# → [1, 4, 5, 7]\n# → [2, 7, 6, 15]\n# → [6, 8, 7, 8]\ni, j, path = R-1, C-1, [(R-1, C-1)]      # 역추적: 더 작은 쪽에서 왔다\nwhile (i, j) != (0, 0):\n    if i and (j == 0 or dp[i-1][j] <= dp[i][j-1]): i -= 1\n    else: j -= 1\n    path.append((i, j))\nprint(dp[-1][-1], path[::-1])   # → 8 [(0, 0), (0, 1), (0, 2), (1, 2), (2, 2), (2, 3)]\n~~~\n\n## 5. LIS: O(n²) → O(n log n)\n- tails[L] = 길이 L+1 증가수열의 **가능한 최소 끝값**. 끝값이 작을수록 뒤에 붙일 여지가 크므로 교환 논증으로 정당. tails는 항상 엄격 증가 → bisect로 위치 탐색.\n- tails 자체는 LIS가 아님 → prev 기록으로 복원. 비교 모델 하한 Ω(n log n)(Fredman, 1975)이므로 최적.\n\n~~~python\nimport bisect, random\nfrom itertools import combinations\ndef lis_n2(a):\n    dp = [1] * len(a)\n    for i in range(len(a)):\n        for j in range(i):\n            if a[j] < a[i]: dp[i] = max(dp[i], dp[j] + 1)\n    return dp\ndef lis_nlogn(a):\n    tails, idx, prev = [], [], [-1] * len(a)\n    for i, x in enumerate(a):\n        L = bisect.bisect_left(tails, x)          # 엄격 증가 → bisect_left\n        if L == len(tails): tails.append(x); idx.append(i)\n        else: tails[L] = x; idx[L] = i\n        prev[i] = idx[L-1] if L else -1\n    k, seq = (idx[-1] if idx else -1), []\n    while k != -1: seq.append(a[k]); k = prev[k]\n    return seq[::-1]\na = [3, 10, 2, 1, 20, 4, 6, 7]\nprint(lis_n2(a), lis_nlogn(a))   # → [1, 2, 1, 1, 3, 2, 3, 4] [1, 4, 6, 7]\ndef brute(a):\n    return max((r for r in range(len(a) + 1) for c in combinations(a, r)\n                if all(x < y for x, y in zip(c, c[1:]))), default=0)\ndef is_sub(s, t):\n    it = iter(t); return all(c in it for c in s)\nrandom.seed(1)\nfor _ in range(300):\n    b = [random.randint(0, 9) for _ in range(random.randint(1, 10))]\n    s = lis_nlogn(b)\n    assert len(s) == max(lis_n2(b)) == brute(b) and is_sub(s, b)\nprint('무작위 300개 검증 통과')   # → 무작위 300개 검증 통과\n~~~\n\n## 6. 분할정복·탐욕과 비교\n| 구분 | 분할정복 | 동적계획법 | 탐욕 |\n|---|---|---|---|\n| 부분문제 | 서로 독립 | 중복 | 선택 후 하나만 남음 |\n| 결정 방식 | 모두 결합 | 모든 선택지 비교 | 지역 최선 하나 |\n| 정당성 | 귀납 | 최적 부분구조 | 탐욕 선택 속성·교환 논증 |\n| 예 | 합병 정렬 | 배낭·LCS | 활동 선택·허프만 |\n\n## 7. 실무 연결·최신 동향\n- DB 쿼리 최적화기: System R(Selinger, 1979) 이후 조인 순서를 부분 집합 DP로 탐색. PostgreSQL은 조인 테이블 수가 geqo_threshold(기본 12) 이상이면 유전 알고리즘(GEQO)으로 전환 — 상태 공간 2ⁿ 폭발의 현실적 대응.\n- 음성 인식·통신 복호의 비터비(Viterbi) = HMM 위 최대 확률 경로 DP. diff(LCS), 맞춤법 교정(편집 거리), 강화학습(벨만 방정식).\n- 용량 계획: 노드 타입 조합으로 요구 자원을 최소 비용에 맞추기 = 배낭·동전 교환형 DP(규모가 크면 ILP 솔버).\n\n> 기술사 포인트: \"정의 → 2조건 → 설계 5단계 → 하향식/상향식 비교표 → 표 추적(해 복원 포함) → 분할정복·탐욕 비교\" 순서로 쓰고, 복잡도는 반드시 \"상태 수 × 전이 비용\"으로 유도해 보이면 변별력이 생긴다.",
 "sum": "동적계획법은 최적 부분구조와 중복 부분문제를 갖는 문제를 상태·전이·기저·계산 순서로 정의하고 부분문제 답을 표에 저장해 한 번씩만 계산하는 기법이다. 복잡도는 상태 수 × 전이 비용이며, 하향식(메모이제이션)과 상향식(타뷸레이션)은 상태 공간의 조밀도와 오버헤드로 고른다. LIS처럼 전이를 자료구조(이진 탐색)로 가속하면 O(n²)을 O(n log n)으로 줄일 수 있다.",
 "essay": {
  "q": "동적계획법(Dynamic Programming)에 대하여 가. 개념과 적용 조건(벨만 최적성 원리 포함) 나. 설계 절차와 메모이제이션·타뷸레이션 비교 다. 최장 증가 부분수열(LIS)의 O(n²)·O(n log n) 풀이 과정 라. 분할정복·탐욕 기법과의 비교",
  "intro": "중복 부분문제를 한 번만 계산해 지수 시간 탐색을 다항 시간으로 바꾸는 설계 기법으로, DB 최적화기·비터비·강화학습의 기반임.",
  "body": [
   "개념: 최적 부분구조·중복 부분문제, 벨만 최적성 원리, 부분문제 DAG",
   "설계 5단계(상태·전이·기저·순서·복원)와 복잡도 = 상태 수 × 전이 비용, 하향식/상향식 비교표",
   "LIS: dp[i] 점화식 O(n²) 추적 → tails+이진 탐색 O(n log n), prev 역추적으로 복원",
   "분할정복(독립)·탐욕(지역 선택)과 부분문제 관계·정당성 비교표"
  ],
  "concl": "DP의 핵심은 \"상태 설계\"이며, 상태 공간이 폭발하면 근사·휴리스틱(PostgreSQL GEQO)으로 넘어가는 경계를 아는 것이 실무 역량임.",
  "kw": [
   "최적 부분구조",
   "중복 부분문제",
   "벨만 최적성 원리",
   "점화식",
   "메모이제이션",
   "타뷸레이션",
   "역추적",
   "상태 수",
   "O(n log n)"
  ]
 },
 "rel": [
  "dt-divide",
  "dt-greedy",
  "dt-dp-classic"
 ]
},
{
 "id": "dt-dp-classic",
 "s": "dt",
 "area": "동적계획법",
 "title": "고전 DP: 배낭·LCS·편집 거리·행렬 연쇄",
 "kw": [
  "0/1 배낭",
  "의사다항 시간",
  "무한 배낭",
  "LCS",
  "편집 거리",
  "행렬 연쇄 곱셈",
  "동전 교환",
  "공간 최적화"
 ],
 "cues": [
  [
   "0/1 배낭의 점화식과, O(nW)가 다항 시간이 아닌 이유는?",
   "K[i][c] = max(K[i−1][c], K[i−1][c−wᵢ] + vᵢ)(wᵢ ≤ c일 때). 입력 크기는 W의 값이 아니라 비트 수 log W이므로 O(nW) = O(n·2^(log W))는 입력 길이에 지수인 의사다항 시간임. 그래서 0/1 배낭은 NP-완전이면서도 W가 작으면 빠르게 풀리는 약 NP-완전 문제임."
  ],
  [
   "1차원 배열 배낭에서 용량을 역순으로 도는 이유와 무한 배낭과의 차이는?",
   "역순으로 돌면 d[c−wᵢ]가 아직 이번 물건을 반영하지 않은 이전 행 값이어서 각 물건을 한 번만 씀(0/1). 정순으로 돌면 같은 물건을 반영한 값을 다시 참조하므로 물건을 무한히 쓰는 무한 배낭이 됨. 둘 다 O(nW) 시간, O(W) 공간."
  ],
  [
   "LCS 점화식과 diff 도구와의 관계는?",
   "xᵢ = yⱼ이면 L[i][j] = L[i−1][j−1] + 1, 아니면 max(L[i−1][j], L[i][j−1]); O(mn). 두 파일의 줄 단위 LCS가 \"유지되는 줄\"이고 나머지가 삭제(−)·삽입(+)이 됨. 원조 Unix diff는 Hunt–McIlroy(1976), GNU diff·git 기본은 Myers의 O(ND) 알고리즘(D = 편집 거리)으로 비슷한 파일에서 거의 선형임."
  ],
  [
   "편집 거리(레벤슈타인) 점화식과 생물정보학 변형은?",
   "D[i][j] = min(D[i−1][j]+1 삭제, D[i][j−1]+1 삽입, D[i−1][j−1]+[sᵢ≠tⱼ] 교체/일치), 기저 D[i][0]=i, D[0][j]=j, O(mn). DNA·단백질 서열 정렬은 점수 행렬과 갭 벌점을 쓰는 Needleman–Wunsch(전역)와, 음수를 0으로 잘라 국소 최댓값을 찾는 Smith–Waterman(지역)이 같은 표 구조임."
  ],
  [
   "행렬 연쇄 곱셈 DP의 점화식과 O(n³)의 근거는?",
   "m[i][j] = min_{i≤k<j} m[i][k] + m[k+1][j] + p_{i−1}·p_k·p_j. 상태(구간) O(n²) × 분할 위치 O(n) = O(n³), 공간 O(n²). 괄호 방법 수는 카탈랑 수로 지수적으로 늘어 전수 조사는 불가능함. 예: 10×100, 100×5, 5×50은 (A1A2)A3 = 7,500회, A1(A2A3) = 75,000회로 10배 차이."
  ],
  [
   "동전 교환에서 탐욕이 실패하는 예와 DP 풀이는?",
   "동전 {1, 3, 4}로 6을 만들 때 탐욕은 4+1+1 = 3개지만 최적은 3+3 = 2개. d[a] = min_c d[a−c] + 1로 O(nA)에 풀고, 경우의 수는 동전을 바깥 루프에 둬 조합(순서 무시)으로 셈. 한국·미국 동전처럼 정준(canonical) 체계에서만 탐욕이 최적임."
  ]
 ],
 "notes": "## 1. 한눈에 보는 고전 DP\n| 문제 | 상태 | 점화식(핵심) | 시간 | 공간 최적화 |\n|---|---|---|---|---|\n| 0/1 배낭 | K[i][c] | max(K[i−1][c], K[i−1][c−wᵢ]+vᵢ) | O(nW) | O(W), 역순 |\n| 무한 배낭 | d[c] | max(d[c], d[c−wᵢ]+vᵢ) | O(nW) | O(W), 정순 |\n| LCS | L[i][j] | 일치: 대각+1 / 불일치: max(위, 왼쪽) | O(mn) | O(min(m,n)) |\n| 편집 거리 | D[i][j] | min(삭제, 삽입, 교체·일치) | O(mn) | O(min(m,n)) |\n| 행렬 연쇄 | m[i][j] | min_k m[i][k]+m[k+1][j]+p_{i−1}p_k p_j | O(n³) | — |\n| 동전(최소 개수) | d[a] | min_c d[a−c]+1 | O(nA) | O(A) |\n\n## 2. 0/1 배낭과 의사다항 시간\n- 물건 i를 넣거나(용량 c−wᵢ의 이전 행) 안 넣거나(같은 열의 이전 행) 중 큰 값. 역추적: K[i][c] ≠ K[i−1][c]이면 i를 넣은 것.\n- O(nW)는 **의사다항**: 입력 크기는 log W 비트이므로 W에 대해 지수. 0/1 배낭(결정형)은 NP-완전이지만 약 NP-완전. W가 크면 가치 기준 DP O(nV), FPTAS(가치 스케일링), 분기 한정으로 대응.\n- 분할 가능 배낭은 단위 가치 순 탐욕 O(n log n)이 최적이지만 0/1에는 반례가 있음.\n\n~~~python\nimport random\nfrom itertools import combinations\ndef knap01(w, v, W, trace=False):\n    n = len(w); K = [[0] * (W + 1) for _ in range(n + 1)]\n    for i in range(1, n + 1):\n        for c in range(W + 1):\n            K[i][c] = K[i-1][c]                                  # i번째 안 넣음\n            if w[i-1] <= c:                                      # 넣음: '이전 행' 참조 → 재사용 금지\n                K[i][c] = max(K[i][c], K[i-1][c - w[i-1]] + v[i-1])\n    if trace:\n        print('i\\\\c' + ''.join(f'{c:3}' for c in range(W + 1)))\n        for i in range(n + 1): print(f'{i:3}' + ''.join(f'{x:3}' for x in K[i]))\n    items, c = [], W\n    for i in range(n, 0, -1):                                    # 역추적\n        if K[i][c] != K[i-1][c]: items.append(i); c -= w[i-1]\n    return K[n][W], items[::-1]\nprint(knap01([1, 3, 4, 5], [1, 4, 5, 7], 7, trace=True))\n# → i\\c  0  1  2  3  4  5  6  7\n# →   0  0  0  0  0  0  0  0  0\n# →   1  0  1  1  1  1  1  1  1\n# →   2  0  1  1  4  5  5  5  5\n# →   3  0  1  1  4  5  6  6  9\n# →   4  0  1  1  4  5  7  8  9\n# → (9, [2, 3])   물건 2(무게 3, 가치 4) + 물건 3(무게 4, 가치 5)\ndef knap_1d(w, v, W):\n    d = [0] * (W + 1)\n    for wi, vi in zip(w, v):\n        for c in range(W, wi - 1, -1):                           # 역순 = 0/1, 정순이면 무한 배낭\n            d[c] = max(d[c], d[c - wi] + vi)\n    return d[W]\nrandom.seed(7)\nfor _ in range(200):\n    n = random.randint(1, 8); W = random.randint(0, 15)\n    w = [random.randint(1, 6) for _ in range(n)]; v = [random.randint(1, 9) for _ in range(n)]\n    best = max(sum(v[i] for i in s) for r in range(n + 1)\n               for s in combinations(range(n), r) if sum(w[i] for i in s) <= W)\n    assert knap01(w, v, W)[0] == knap_1d(w, v, W) == best\nprint('2ⁿ 전수 조사와 200회 일치')   # → 2ⁿ 전수 조사와 200회 일치\n~~~\n\n## 3. LCS와 diff\n- 최적 부분구조: xₘ = yₙ이면 그 글자는 어떤 LCS의 끝에 놓을 수 있음(교환 논증) → 대각선 +1. 다르면 둘 중 하나는 LCS에 안 쓰임 → max(위, 왼쪽).\n- 원조 Unix diff는 Hunt–McIlroy(1976), GNU diff·git 기본은 Myers의 O(ND)(1986). git diff는 --patience, --histogram 옵션도 제공.\n- 이론 하한: 강한 지수 시간 가설(SETH)이 참이면 LCS·편집 거리는 O(n^(2−ε))로 풀 수 없음(2015년 Backurs–Indyk 등) → 실무는 휴리스틱·대역 제한·비트 병렬로 상수를 줄임.\n\n~~~python\ndef lcs_table(x, y):\n    L = [[0] * (len(y) + 1) for _ in range(len(x) + 1)]\n    for i in range(1, len(x) + 1):\n        for j in range(1, len(y) + 1):\n            L[i][j] = L[i-1][j-1] + 1 if x[i-1] == y[j-1] else max(L[i-1][j], L[i][j-1])\n    return L\ndef diff(x, y):                    # 역추적: 같음 ' ', 삭제 '-', 삽입 '+'\n    L = lcs_table(x, y); i, j, out = len(x), len(y), []\n    while i or j:\n        if i and j and x[i-1] == y[j-1]: out.append(' ' + x[i-1]); i -= 1; j -= 1\n        elif j and (i == 0 or L[i][j-1] >= L[i-1][j]): out.append('+' + y[j-1]); j -= 1\n        else: out.append('-' + x[i-1]); i -= 1\n    return out[::-1]\nx, y = 'ABCBDAB', 'BDCABA'\nL = lcs_table(x, y)\nprint('   ø ' + ' '.join(y))\nfor i in range(len(x) + 1): print(' ' + ('ø' + x)[i] + ' ' + ' '.join(map(str, L[i])))\n# →    ø B D C A B A\n# →  ø 0 0 0 0 0 0 0\n# →  A 0 0 0 0 1 1 1\n# →  B 0 1 1 1 1 2 2\n# →  C 0 1 1 2 2 2 2\n# →  B 0 1 1 2 2 3 3\n# →  D 0 1 2 2 2 3 3\n# →  A 0 1 2 2 3 3 4\n# →  B 0 1 2 2 3 4 4\nprint(''.join(s[1] for s in diff(x, y) if s[0] == ' '))     # → BDAB\nprint(diff(['kind: Pod', 'image: nginx:1.25', 'replicas: 2'],\n           ['kind: Pod', 'image: nginx:1.27', 'replicas: 2']))\n# → [' kind: Pod', '-image: nginx:1.25', '+image: nginx:1.27', ' replicas: 2']\n~~~\n\n## 4. 편집 거리·행렬 연쇄·동전 교환\n- 편집 거리 응용: 맞춤법 교정(거리 ≤ 2 후보), 퍼지 검색, DNA 정렬(Needleman–Wunsch 전역, Smith–Waterman 지역). 인접 전치를 1회로 치면 다메라우–레벤슈타인.\n- 행렬 연쇄: 괄호 방법 수는 카탈랑 수 C(n−1) ≈ 4ⁿ/n^1.5 → DP O(n³). 텐서 축약 순서 최적화(numpy.einsum의 optimize, einsum_path)가 같은 문제.\n- 동전: {1,3,4}로 6 → 탐욕 3개(4+1+1), DP 2개(3+3). 경우의 수는 동전을 바깥 루프에 둬야 순서 중복이 없음.\n\n~~~python\ndef edit_distance(s, t):\n    D = [[i + j if i * j == 0 else 0 for j in range(len(t) + 1)] for i in range(len(s) + 1)]\n    for i in range(1, len(s) + 1):\n        for j in range(1, len(t) + 1):\n            D[i][j] = min(D[i-1][j] + 1, D[i][j-1] + 1, D[i-1][j-1] + (s[i-1] != t[j-1]))\n    return D[-1][-1], D[-1]                                # 거리, 마지막 행\nprint(edit_distance('kitten', 'sitting'))    # → (3, [6, 6, 5, 4, 3, 3, 2, 3])\ndef matrix_chain(p):                         # Ai = p[i-1] × p[i]\n    n = len(p) - 1\n    m = [[0] * (n + 1) for _ in range(n + 1)]; s = [[0] * (n + 1) for _ in range(n + 1)]\n    for length in range(2, n + 1):           # 구간 길이 오름차순\n        for i in range(1, n - length + 2):\n            j = i + length - 1\n            m[i][j], s[i][j] = min((m[i][k] + m[k+1][j] + p[i-1] * p[k] * p[j], k) for k in range(i, j))\n    par = lambda i, j: f'A{i}' if i == j else '(' + par(i, s[i][j]) + par(s[i][j] + 1, j) + ')'\n    return m[1][n], par(1, n)\nprint(matrix_chain([30, 35, 15, 5, 10, 20, 25]))   # → (15125, '((A1(A2A3))((A4A5)A6))')\nprint(matrix_chain([10, 100, 5, 50]))               # → (7500, '((A1A2)A3)')\ndef coins(cs, A):\n    mn, ways = [0] + [float('inf')] * A, [1] + [0] * A\n    for a in range(1, A + 1): mn[a] = min(mn[a - c] + 1 for c in cs if c <= a)\n    for c in cs:\n        for a in range(c, A + 1): ways[a] += ways[a - c]\n    return mn[A], ways[A]\nprint(coins([1, 3, 4], 6))                   # → (2, 4)\n~~~\n\n## 5. 실무 연결\n- diff·패치·GitOps 드리프트 비교(kubectl diff, Argo CD), 코드 리뷰 도구 = LCS 계열. 로그·알림 중복 묶기, 검색 오타 교정 = 편집 거리.\n- 리소스 배분(예산 안에서 가치 최대 작업 선택) = 0/1 배낭, 단 W가 크면 ILP 솔버나 근사로 전환.\n\n> 기술사 포인트: 배낭은 \"표 + 역추적 + 의사다항(NP-완전과 모순 아님)\"의 3박자가 채점 핵심이다. LCS·편집 거리는 3방향(대각·위·왼쪽) 의존 그림과 diff 연결을 함께 쓰면 실무 감각을 보일 수 있다.",
 "sum": "고전 DP는 2차원 표의 각 칸을 이웃 칸으로 채우는 형태로, 0/1 배낭 O(nW)(의사다항), LCS·편집 거리 O(mn), 행렬 연쇄 O(n³)이 대표다. 역추적으로 실제 해(선택 물건, diff, 괄호)를 복원하고, 이전 행만 참조하면 롤링 배열로 공간을 한 차원 줄인다. 탐욕이 실패하는 동전·0/1 배낭이 DP의 필요성을 보여주는 대표 반례다.",
 "essay": {
  "q": "0/1 배낭 문제에 대하여 가. 점화식과 표 채우기·역추적 과정(물건 4개: 무게 1·3·4·5, 가치 1·4·5·7, 용량 7) 나. O(nW) 의사다항 시간과 NP-완전성의 관계 다. 분할 가능 배낭·무한 배낭과의 비교 및 공간 최적화",
  "intro": "제한된 용량에서 가치 합을 최대화하는 조합 최적화 문제로, 자원 배분·예산 선택의 기본 모델임.",
  "body": [
   "점화식 K[i][c] = max(K[i−1][c], K[i−1][c−wᵢ]+vᵢ)와 기저 K[0][c]=0",
   "5×8 표 추적 결과 최대 가치 9, 역추적으로 물건 2·3 선택",
   "입력 크기 log W 기준 지수 → 의사다항, 약 NP-완전, 가치 기준 DP·FPTAS",
   "분할 가능 배낭 = 탐욕 최적, 무한 배낭 = 정순 1차원, 0/1 = 역순 1차원 O(W) 공간"
  ],
  "concl": "W가 작으면 DP, 크면 FPTAS·분기 한정·ILP 솔버로 고르는 기준을 제시하는 것이 기술사다운 결론임.",
  "kw": [
   "점화식",
   "역추적",
   "의사다항",
   "NP-완전",
   "분할 가능 배낭",
   "무한 배낭",
   "롤링 배열",
   "FPTAS",
   "O(nW)"
  ]
 },
 "rel": [
  "dt-dp",
  "dt-branch-bound",
  "ap-np-reduction"
 ]
},
{
 "id": "dt-dp-advanced",
 "s": "dt",
 "area": "동적계획법",
 "title": "고급 DP: 비트마스크·트리·구간·확률",
 "kw": [
  "비트마스크 DP",
  "Held-Karp",
  "트리 DP",
  "구간 DP",
  "최적 이진 탐색 트리",
  "자릿수 DP",
  "기댓값 DP",
  "가치 반복"
 ],
 "cues": [
  [
   "Held-Karp 알고리즘의 상태·점화식·복잡도는?",
   "상태 C(S, j) = 출발 도시 0에서 집합 S를 모두 방문하고 j에서 끝나는 최소 비용. C(S∪{k}, k) = min_j C(S, j) + d(j, k). 상태 n·2ⁿ × 전이 n = O(n²2ⁿ) 시간, O(n2ⁿ) 공간. 순열 전수 조사 (n−1)!보다 훨씬 작지만 여전히 지수(n=20에서 상태 약 2천만)이므로 실무 한계는 n≈20~25임."
  ],
  [
   "트리에서 최대 독립 집합을 구하는 DP는?",
   "inc[u] = w(u) + ∑ exc[자식], exc[u] = ∑ max(inc[자식], exc[자식])를 후위 순서(자식 먼저)로 계산하고 답은 max(inc[root], exc[root]). 간선마다 상수 작업이므로 O(n). 일반 그래프에서는 NP-hard지만 트리(또는 트리 너비가 작은 그래프)에서는 다항임."
  ],
  [
   "구간 DP의 계산 순서와 최적 이진 탐색 트리 점화식은?",
   "구간 길이 오름차순으로 채워야 작은 구간이 먼저 준비됨. e[i][j] = min_{i≤r≤j} e[i][r−1] + e[r+1][j] + w(i, j) — 루트 r을 고르면 양쪽 서브트리가 한 단계 깊어지므로 구간 확률 합 w가 더해짐. O(n³), Knuth 최적화로 O(n²)."
  ],
  [
   "자릿수 DP에서 tight 플래그의 역할은?",
   "지금까지 고른 자릿수가 상한 N의 접두사와 같은지(tight) 여부를 상태에 넣어, tight일 때만 다음 자릿수를 N의 해당 자릿수 이하로 제한함. 상태 = (위치, 누적 조건 값, tight)로 0~N 범위의 조건 만족 수를 O(자릿수 × 조건 상태 × 10)에 셈(10¹⁸도 즉시)."
  ],
  [
   "벨만 최적 방정식과 가치 반복이 수렴하는 이유는?",
   "V*(s) = max_a ∑ P(s′|s,a)[R(s,a,s′) + γV*(s′)]. 우변 연산자(벨만 연산자)는 할인율 γ<1에 대해 최대 노름 γ-수축 사상이므로 바나흐 고정점 정리에 의해 유일한 고정점으로 수렴하고 오차가 매 반복 γ배 이하로 줄어듦. 반복당 O(|S|²|A|)."
  ],
  [
   "상태 공간 폭발에 대처하는 방법은?",
   "① 상태 축소(대칭·불필요 차원 제거, 좌표 압축) ② 전이 최적화(Knuth·CHT 등) ③ 문제 구조 활용(트리 분해, 평면성) ④ 근사·휴리스틱(대규모 TSP는 LKH·Concorde 분기 절단, 쿼리 최적화기는 GEQO) ⑤ 함수 근사(강화학습에서 표 대신 신경망으로 가치 함수 근사)."
  ]
 ],
 "notes": "## 1. 고급 DP 유형 지도\n| 유형 | 상태 | 대표 문제 | 복잡도 |\n|---|---|---|---|\n| 비트마스크 | (방문 집합 S, 현재 j) | TSP(Held-Karp), 할당 | O(n²2ⁿ) / 공간 O(n2ⁿ) |\n| 트리 | (정점 u, 선택 여부) | 최대 독립 집합, 트리 지름 | O(n) |\n| 구간 | 구간 [i, j] | 최적 BST, 팰린드롬 분할 | O(n³) → Knuth O(n²) |\n| 자릿수 | (위치, 조건 값, tight) | 0~N 중 조건 만족 수 | O(자릿수 × 상태 × 10) |\n| 확률·기댓값 | 상태별 기댓값 | 주사위 게임, 흡수 마르코프 체인 | 상태 × 전이 |\n| MDP | 상태별 가치 V(s) | 강화학습, 재고 관리 | 반복당 O(|S|²|A|) |\n\n## 2. 비트마스크 DP: Held-Karp(1962)\n- 집합을 정수 비트로 표현: S >> k & 1(포함 검사), S | 1 << k(추가). 벨만과 Held–Karp가 1962년 독립 발표.\n- C(S∪{k}, k) = min_j C(S, j) + d(j, k) → 상태 n2ⁿ × 전이 n. 순서가 아닌 \"집합 + 마지막 도시\"만 기억하는 것이 핵심(같은 집합을 다른 순서로 방문한 경로들을 하나로 합침).\n\n~~~python\nimport random, math\nfrom itertools import permutations\ndef held_karp(d):\n    n = len(d); INF = float('inf')\n    C = [[INF] * n for _ in range(1 << n)]; P = [[-1] * n for _ in range(1 << n)]\n    C[1][0] = 0                                     # 도시 0에서 출발\n    for S in range(1, 1 << n, 2):                   # 0을 포함한 집합만(홀수)\n        for j in range(n):\n            if C[S][j] == INF: continue\n            for k in range(n):\n                if S >> k & 1: continue\n                T = S | 1 << k\n                if C[S][j] + d[j][k] < C[T][k]: C[T][k], P[T][k] = C[S][j] + d[j][k], j\n    full = (1 << n) - 1\n    cost, last = min((C[full][j] + d[j][0], j) for j in range(1, n))\n    tour, S = [], full\n    while last != -1: tour.append(last); S, last = S ^ 1 << last, P[S][last]\n    return cost, tour[::-1] + [0]\nd = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]\nprint(held_karp(d))                                 # → (80, [0, 2, 3, 1, 0])\nrandom.seed(3)\nfor _ in range(30):                                 # 비대칭 거리, (n-1)! 전수 조사와 비교\n    n = random.randint(2, 7)\n    m = [[0 if i == j else random.randint(1, 50) for j in range(n)] for i in range(n)]\n    assert held_karp(m)[0] == min(sum(m[a][b] for a, b in zip((0,) + p, p + (0,)))\n                                  for p in permutations(range(1, n)))\nfor n in (15, 20):\n    print(n, n * 2**n, f'{math.factorial(n - 1):.1e}')\n# → 15 491520 8.7e+10\n# → 20 20971520 1.2e+17\n~~~\n\n## 3. 트리 DP: 가중 최대 독립 집합\n- 후위 순서(자식 → 부모)로 inc/exc 두 값을 올림. 재귀 대신 반복 DFS로 깊이 한계 회피. 트리 분해 위 DP로 일반화하면 지수가 트리 너비에만 붙음(FPT).\n\n~~~python\nimport random\ndef tree_mis(n, edges, w, root=0):\n    adj = [[] for _ in range(n)]\n    for a, b in edges: adj[a].append(b); adj[b].append(a)\n    order, parent, stack = [], [-1] * n, [root]\n    while stack:                                    # 반복 DFS로 방문 순서 기록\n        u = stack.pop(); order.append(u)\n        for v in adj[u]:\n            if v != parent[u]: parent[v] = u; stack.append(v)\n    inc, exc = w[:], [0] * n\n    for u in reversed(order):                       # 자식 → 부모\n        if (p := parent[u]) >= 0:\n            inc[p] += exc[u]                        # 부모 포함 → 자식 제외\n            exc[p] += max(inc[u], exc[u])           # 부모 제외 → 자식 자유\n    return max(inc[root], exc[root])\nprint(tree_mis(6, [(0, 1), (0, 2), (1, 3), (1, 4), (2, 5)], [3, 2, 1, 10, 1, 5]))   # → 19\nrandom.seed(5)\nfor _ in range(200):\n    n = random.randint(1, 12); E = [(random.randrange(i), i) for i in range(1, n)]\n    W = [random.randint(0, 9) for _ in range(n)]\n    best = max(sum(W[i] for i in range(n) if m >> i & 1) for m in range(1 << n)\n               if all(not (m >> a & 1 and m >> b & 1) for a, b in E))\n    assert tree_mis(n, E, W) == best\nprint('2ⁿ 전수 조사와 200회 일치')                    # → 2ⁿ 전수 조사와 200회 일치\n~~~\n\n## 4. 구간 DP: 최적 이진 탐색 트리\n- 키 탐색 확률 p, 실패 확률 q가 주어질 때 기대 탐색 비용 최소 BST. 길이 오름차순으로 채움. 팰린드롬 분할 최소 컷도 pal[i][j] 구간 DP + cut[j] 1차원 DP로 O(n²).\n\n~~~python\ndef obst(p, q):                                     # CLRS 최적 BST 예제, p[0]은 미사용\n    n = len(p) - 1\n    e = [[0.0] * (n + 1) for _ in range(n + 2)]; w = [[0.0] * (n + 1) for _ in range(n + 2)]\n    root = [[0] * (n + 1) for _ in range(n + 1)]\n    for i in range(1, n + 2): e[i][i-1] = w[i][i-1] = q[i-1]     # 빈 구간 = 더미 노드\n    for length in range(1, n + 1):\n        for i in range(1, n - length + 2):\n            j = i + length - 1\n            w[i][j] = w[i][j-1] + p[j] + q[j]\n            e[i][j], root[i][j] = min((e[i][r-1] + e[r+1][j] + w[i][j], r) for r in range(i, j + 1))\n    shape = lambda i, j: '·' if i > j else (f'k{root[i][j]}' if i == j else\n            f'k{root[i][j]}({shape(i, root[i][j]-1)},{shape(root[i][j]+1, j)})')\n    return round(e[1][n], 4), shape(1, n)\nprint(obst([0, .15, .10, .05, .10, .20], [.05, .10, .05, .05, .05, .10]))\n# → (2.75, 'k2(k1,k5(k4(k3,·),·))')\n~~~\n\n## 5. 자릿수 DP와 확률·기댓값 DP\n~~~text\ncount(pos, r, tight):                 # 0..N 중 자릿수 합 ≡ 0 (mod k)인 수\n    if pos == len(N): return [r == 0]\n    lim = N[pos] if tight else 9      # tight이면 상한 N의 자릿수까지만\n    return ∑_{d=0..lim} count(pos+1, (r+d) mod k, tight ∧ d==lim)\n상태 수 = 자릿수 × k × 2 → N=10¹⁸, k=9 도 수천 번 호출\n~~~\n- 기댓값 DP: 기댓값의 선형성으로 E[s] = 비용 + ∑ P(s′|s)·E[s′]. 순환이 있으면 연립방정식이나 반복법.\n- MDP(S, A, P, R, γ)의 벨만 최적 방정식 V*(s) = max_a ∑ P(s′|s,a)[R + γV*(s′)]. 벨만 연산자는 γ-수축 → 가치 반복이 유일 고정점으로 수렴(오차 γᵏ). 정책 반복은 평가·개선을 번갈아 보통 더 적은 반복. Q-러닝·DQN은 모델(P) 없이 표본으로 같은 방정식을 근사.\n\n~~~python\nS, GOAL, gamma = 5, 4, 0.9           # 미끄러운 복도 0..4, 목표 +10, 걸음당 -1, 의도대로 갈 확률 0.8\ndef q(V, s, a):\n    nxt = lambda dlt: min(max(s + dlt, 0), S - 1)\n    return sum(pr * ((10 if t == GOAL else -1) + gamma * (0 if t == GOAL else V[t]))\n               for pr, t in ((0.8, nxt(a)), (0.2, nxt(-a))))\nV = [0.0] * S\nfor it in range(1, 100):\n    newV = [0.0 if s == GOAL else max(q(V, s, a) for a in (-1, 1)) for s in range(S)]\n    delta = max(abs(x - y) for x, y in zip(newV, V)); V = newV\n    if it <= 2: print(it, [round(x, 2) for x in V])\n    if delta < 1e-6: break\n# → 1 [-1.0, -1.0, -1.0, 7.8, 0.0]\n# → 2 [-1.9, -1.9, 4.44, 7.62, 0.0]\nprint(it, [round(x, 2) for x in V])   # → 34 [2.07, 3.75, 6.08, 8.89, 0.0]\nprint(['→' if q(V, s, 1) >= q(V, s, -1) else '←' for s in range(GOAL)])   # → ['→', '→', '→', '→']\n~~~\n가치가 목표 쪽에서 한 칸씩 \"역전파\"되듯 퍼지는 것이 보인다(1회차엔 목표 옆 칸만 양수).\n\n## 6. 실무 연결\n- 비트마스크: 경유지 10~20개 배송·드론 경로, 소규모 작업 배정. 대규모 TSP는 Concorde(분기 절단)·LKH 휴리스틱.\n- 트리 DP: 조직도·파일 시스템·쿠버네티스 OwnerReference 트리의 비용 집계, 트리형 네트워크에서 감시 노드 최소 배치(최소 지배 집합).\n- 가치 반복·정책 반복: 강화학습 이론의 기초, 재고·오토스케일링 정책을 MDP로 모델링할 때의 기준선.\n\n> 기술사 포인트: 고급 DP는 \"상태에 무엇을 넣어야 과거를 잊어도 되는가(마르코프성)\"로 설명하라. Held-Karp는 순서 대신 집합을 기억해 (n−1)!을 n²2ⁿ으로 줄인다는 한 문장과 복잡도 비교 수치가 핵심이다.",
 "sum": "고급 DP는 상태 설계로 문제 구조를 압축한다: 비트마스크는 방문 집합(Held-Karp O(n²2ⁿ)), 트리 DP는 정점별 포함/제외(O(n)), 구간 DP는 [i, j] 구간(최적 BST O(n³)), 자릿수 DP는 (위치, 조건, tight)를 상태로 쓴다. 확률 DP와 MDP의 가치 반복은 벨만 연산자가 γ-수축 사상이라 수렴하며 강화학습의 기초가 된다.",
 "essay": {
  "q": "외판원 문제(TSP)와 고급 동적계획법에 대하여 가. 비트마스크 DP(Held-Karp)의 상태 정의와 점화식 나. 시간·공간 복잡도와 전수 조사 비교 다. 트리 DP·구간 DP의 상태 설계 차이 라. 대규모 TSP의 실무 해법",
  "intro": "TSP는 NP-hard이지만 상태를 \"방문 집합 + 마지막 도시\"로 압축하면 (n−1)! 탐색을 n²2ⁿ으로 줄일 수 있음.",
  "body": [
   "상태 C(S, j), 점화식 C(S∪{k}, k) = min_j C(S, j) + d(j, k), 기저 C({0}, 0) = 0, 역추적으로 경로 복원",
   "시간 O(n²2ⁿ)·공간 O(n2ⁿ), n=20: 상태 약 2.1×10⁷ vs 순열 1.2×10¹⁷",
   "트리 DP(자식 → 부모, O(n))와 구간 DP(길이 오름차순, O(n³)·Knuth O(n²)) 비교표",
   "대규모: 크리스토피데스 근사, LKH 휴리스틱, Concorde 분기 절단, 메타휴리스틱"
  ],
  "concl": "정확해는 n≈20까지 Held-Karp, 그 이상은 근사·휴리스틱·분기 한정으로 전환하는 규모별 전략이 실무 결론임.",
  "kw": [
   "비트마스크",
   "Held-Karp",
   "O(n²2ⁿ)",
   "NP-hard",
   "트리 DP",
   "구간 DP",
   "역추적",
   "근사 알고리즘",
   "분기 한정"
  ]
 },
 "rel": [
  "dt-dp",
  "dt-dp-optimization",
  "dt-approx"
 ]
},
{
 "id": "dt-dp-optimization",
 "s": "dt",
 "area": "동적계획법",
 "title": "DP 최적화 기법",
 "kw": [
  "롤링 배열",
  "히르슈버그",
  "단조 덱",
  "볼록 껍질 트릭",
  "분할정복 최적화",
  "Knuth 최적화",
  "사각 부등식",
  "비트 병렬"
 ],
 "cues": [
  [
   "롤링 배열의 적용 조건과 한계는?",
   "dp의 i행이 직전 몇 개 행에만 의존할 때 그 행들만 남겨 공간을 한 차원 줄임(배낭 O(nW)→O(W), LCS O(mn)→O(n)). 한계는 지난 행을 버려서 역추적으로 해를 복원할 수 없다는 것이며, 해까지 필요하면 히르슈버그 같은 분할정복 결합이 필요함."
  ],
  [
   "히르슈버그 알고리즘의 원리와 복잡도는?",
   "x를 반으로 나눠 앞 절반은 정방향, 뒤 절반은 역방향으로 LCS 마지막 행만(롤링) 구한 뒤 left[j] + right[j]가 최대인 지점 k에서 y를 자르고 양쪽을 재귀 처리함. 공간 O(m+n), 시간은 mn(1 + 1/2 + 1/4 + …) ≤ 2mn으로 O(mn) 유지. 유전체 정렬·대용량 diff에서 표 전체를 메모리에 못 올릴 때 씀."
  ],
  [
   "단조 덱 최적화의 적용 형태와 O(n)인 이유는?",
   "dp[i] = f(i) + max(또는 min) dp[j], j ∈ [i−k, i−1]처럼 슬라이딩 창의 최댓값을 구하는 형태. 덱에 dp값이 내림차순인 인덱스만 유지해 맨 앞이 창의 최댓값이 됨. 각 인덱스는 한 번 들어가고 최대 한 번 나오므로 분할상환 총 연산 ≤ 2n, O(nk)→O(n)."
  ],
  [
   "볼록 껍질 트릭(CHT)의 적용 형태와, 단조성이 없을 때의 대안은?",
   "dp[i] = min_j (m_j·x_i + b_j) + c_i처럼 j마다 직선 하나, i마다 x에서의 최솟값 질의가 되는 형태. 직선 하한 포락선(볼록 껍질)을 유지하며, 기울기 추가와 질의 x가 모두 단조이면 포인터로 분할상환 O(1) → 전체 O(n). 질의가 단조가 아니면 껍질 위 이진 탐색 O(log n), 기울기도 단조가 아니면 리차오 트리(Li Chao tree) O(log C)를 씀."
  ],
  [
   "Knuth 최적화의 조건과 O(n²)인 근거는?",
   "dp[i][j] = min_{i≤k<j} dp[i][k] + dp[k+1][j] + w(i, j)에서 w가 사각 부등식 w(a,c)+w(b,d) ≤ w(a,d)+w(b,c)(a≤b≤c≤d)와 단조성 w(b,c) ≤ w(a,d)를 만족하면 opt[i][j−1] ≤ opt[i][j] ≤ opt[i+1][j]. 같은 길이의 구간들에서 탐색 범위 합이 망원급수로 O(n)이 되어 전체 O(n³)→O(n²). 최적 BST·파일 합치기가 대표 사례."
  ],
  [
   "분할정복 최적화의 조건과 복잡도는?",
   "dp[t][i] = min_{j<i} dp[t−1][j] + C(j, i)에서 최적 분할점 opt(t, i)가 i에 대해 단조 증가할 때(C가 사각 부등식을 만족하면 성립) 가운데 i의 opt를 구하고 왼쪽은 [optlo, opt], 오른쪽은 [opt, opthi]로 재귀함. 재귀 깊이 log n, 각 깊이 O(n) → 층당 O(n log n), 전체 O(kn²)→O(kn log n)."
  ]
 ],
 "notes": "## 1. 기법 선택표\n| 기법 | 적용 형태(조건) | 개선 | 대표 문제 |\n|---|---|---|---|\n| 롤링 배열 | i행이 직전 몇 행에만 의존 | 공간 한 차원 ↓ | 배낭, LCS 길이 |\n| 히르슈버그 | 정렬·LCS + 해 복원 필요 | 공간 O(mn)→O(m+n), 시간 ≤ 2배 | 유전체 정렬, 대용량 diff |\n| 단조 덱 | dp[i]=f(i)+max dp[j], j는 슬라이딩 창 | O(nk)→O(n) | 점프 점수, 창 제약 부분수열 |\n| 볼록 껍질 트릭 | dp[i]=min_j(m_j·x_i+b_j)+c_i | O(n²)→O(n)·O(n log n) | 묶음 비용, 구간 분할 |\n| 분할정복 최적화 | opt(t,i)가 i에 단조 | O(kn²)→O(kn log n) | k개 그룹 분할 |\n| Knuth | w가 사각 부등식·단조 | O(n³)→O(n²) | 최적 BST, 파일 합치기 |\n| 비트 병렬 | 한 열의 차이값이 0/1 | O(mn)→O(⌈m/w⌉·n) | LCS, 근사 문자열 검색 |\n\n공통 사고법: ① 상태 수를 줄일 수 없으면 ② 전이에서 \"최적 j의 후보\"를 줄인다(단조성·볼록성) ③ 그래도 크면 워드 병렬로 상수를 줄인다.\n\n## 2. 공간 최적화: 롤링 배열 → 히르슈버그 → 비트 병렬\n- 롤링 배열은 해 복원 불가 → 히르슈버그(1975)는 가운데 행에서 최적 분할점을 찾아 분할정복. 시간 mn(1 + ½ + ¼ + …) ≤ 2mn.\n- 비트 병렬(Allison–Dix, Hyyrö): LCS 표 한 열의 증가분을 정수 비트로 표현해 덧셈·OR 몇 번으로 한 열을 갱신. 근사 문자열 검색의 Myers(1999)·agrep이 같은 아이디어.\n\n~~~python\nimport random\ndef lcs_row(x, y):                       # 롤링: 마지막 행만 O(|y|) 공간\n    prev = [0] * (len(y) + 1)\n    for a in x:\n        cur = [0]\n        for j, b in enumerate(y, 1):\n            cur.append(prev[j-1] + 1 if a == b else max(prev[j], cur[j-1]))\n        prev = cur\n    return prev\ndef hirschberg(x, y):                    # 선형 공간으로 LCS '문자열' 복원\n    if not x or not y: return ''\n    if len(x) == 1: return x if x in y else ''\n    mid = len(x) // 2\n    left = lcs_row(x[:mid], y)\n    right = lcs_row(x[mid:][::-1], y[::-1])[::-1]\n    k = max(range(len(y) + 1), key=lambda j: left[j] + right[j])    # y를 자를 지점\n    return hirschberg(x[:mid], y[:k]) + hirschberg(x[mid:], y[k:])\ndef lcs_bits(x, y):                      # 비트 병렬: 0 비트 수 = LCS 길이\n    M = {}\n    for i, c in enumerate(x): M[c] = M.get(c, 0) | 1 << i\n    mask = V = (1 << len(x)) - 1\n    for c in y:\n        U = V & M.get(c, 0)\n        V = ((V + U) | (V - U)) & mask\n    return len(x) - bin(V).count('1')\nprint(hirschberg('ABCBDAB', 'BDCABA'), lcs_bits('ABCBDAB', 'BDCABA'))   # → BDAB 4\ndef is_sub(s, t):\n    it = iter(t); return all(c in it for c in s)\nrandom.seed(11)\nfor _ in range(300):\n    a, b = (''.join(random.choices('ACGT', k=random.randint(0, 30))) for _ in range(2))\n    h = hirschberg(a, b)\n    assert len(h) == lcs_row(a, b)[-1] == lcs_bits(a, b) and is_sub(h, a) and is_sub(h, b)\nprint('300회: 길이 일치 + 양쪽의 부분수열')   # → 300회: 길이 일치 + 양쪽의 부분수열\n~~~\n\n## 3. 단조 덱(슬라이딩 창 최댓값)\n~~~python\nfrom collections import deque\nimport random\ndef naive(a, k):                          # dp[i] = a[i] + max(dp[i-k..i-1])\n    dp, ops = [a[0]], 0\n    for i in range(1, len(a)):\n        lo = max(0, i - k); ops += i - lo\n        dp.append(a[i] + max(dp[lo:i]))\n    return dp[-1], ops\ndef mono(a, k):\n    dp, dq, ops = [a[0]], deque([0]), 0   # dq: dp값 내림차순 인덱스\n    for i in range(1, len(a)):\n        while dq[0] < i - k: dq.popleft(); ops += 1      # 창 밖 제거\n        dp.append(a[i] + dp[dq[0]])                      # 맨 앞 = 창 최댓값\n        while dq and dp[dq[-1]] <= dp[i]: dq.pop(); ops += 1   # 다시는 최대가 못 될 후보\n        dq.append(i); ops += 1\n    return dp[-1], ops\nrandom.seed(2)\nfor _ in range(300):\n    a = [random.randint(-9, 9) for _ in range(random.randint(1, 40))]; k = random.randint(1, 6)\n    assert naive(a, k)[0] == mono(a, k)[0]\na = [random.randint(-100, 100) for _ in range(20000)]\nfor k in (10, 1000):\n    print(k, naive(a, k)[1], mono(a, k)[1])\n# → 10 199945 39998\n# → 1000 19499500 39998      (덱 연산 ≤ 2n, k와 무관)\n~~~\n\n## 4. 볼록 껍질 트릭(CHT)\n- 묶음 비용 (구간 합)² + C로 수열을 연속 분할: dp[i] = S_i² + C + min_j(−2S_j·S_i + dp[j] + S_j²) → j마다 직선, 질의 x = S_i. 기울기 −2S_j 감소, 질의 증가 → 포인터 O(n).\n\n~~~python\nimport random\nfrom itertools import accumulate\ndef naive(a, C):\n    S = [0, *accumulate(a)]; dp = [0] * len(S)\n    for i in range(1, len(S)): dp[i] = min(dp[j] + (S[i] - S[j]) ** 2 + C for j in range(i))\n    return dp[-1]\ndef cht(a, C):\n    S = [0, *accumulate(a)]; dp = [0] * len(S); hull, h = [(0, 0)], 0   # (기울기, 절편)\n    bad = lambda l1, l2, l3: (l3[1] - l1[1]) * (l1[0] - l2[0]) <= (l2[1] - l1[1]) * (l1[0] - l3[0])\n    val = lambda l, x: l[0] * x + l[1]\n    for i in range(1, len(S)):\n        x = S[i]\n        while h + 1 < len(hull) and val(hull[h+1], x) <= val(hull[h], x): h += 1\n        dp[i] = val(hull[h], x) + x * x + C\n        new = (-2 * x, dp[i] + x * x)\n        while len(hull) - h >= 2 and bad(hull[-2], hull[-1], new): hull.pop()   # 가려진 직선 제거\n        hull.append(new)\n    return dp[-1]\nprint(naive([1, 3, 2, 4], 5), cht([1, 3, 2, 4], 5))   # → 50 50\nrandom.seed(4)\nfor _ in range(500):\n    a = [random.randint(1, 20) for _ in range(random.randint(1, 30))]; C = random.randint(0, 200)\n    assert naive(a, C) == cht(a, C)\nprint('O(n²) = CHT, 500회 일치')                       # → O(n²) = CHT, 500회 일치\n~~~\n\n## 5. 분할정복 최적화와 Knuth 최적화\n~~~text\nsolve(t, lo, hi, optlo, opthi):       # dp[t][lo..hi] 계산, 최적 j는 [optlo, opthi] 안에 있음\n    if lo > hi: return\n    mid = (lo+hi)/2\n    dp[t][mid], opt = min_{j ∈ [optlo, min(mid-1, opthi)]} dp[t-1][j] + C(j, mid)\n    solve(t, lo, mid-1, optlo, opt);  solve(t, mid+1, hi, opt, opthi)\n깊이 log n × 깊이당 O(n) → 층당 O(n log n)\n~~~\n- Knuth: 사각 부등식 w(a,c)+w(b,d) ≤ w(a,d)+w(b,c), 단조성 w(b,c) ≤ w(a,d) → opt[i][j−1] ≤ opt[i][j] ≤ opt[i+1][j]. 같은 길이 구간들의 범위 합이 망원급수로 O(n) → 전체 O(n²).\n\n~~~python\nimport random\nfrom itertools import accumulate\ndef merge_cost(a, knuth):             # 인접 파일 합치기, 비용 = 구간 합\n    n = len(a); P = [0, *accumulate(a)]\n    dp = [[0] * n for _ in range(n)]; opt = [[i] * n for i in range(n)]; cnt = 0\n    for length in range(2, n + 1):\n        for i in range(n - length + 1):\n            j = i + length - 1\n            lo, hi = (opt[i][j-1], min(opt[i+1][j], j - 1)) if knuth else (i, j - 1)\n            cnt += hi - lo + 1\n            dp[i][j], opt[i][j] = min((dp[i][k] + dp[k+1][j], k) for k in range(lo, hi + 1))\n            dp[i][j] += P[j+1] - P[i]\n    return dp[0][n-1], cnt\nrandom.seed(9)\nfor _ in range(200):\n    a = [random.randint(1, 50) for _ in range(random.randint(1, 25))]\n    assert merge_cost(a, False)[0] == merge_cost(a, True)[0]\na = [random.randint(1, 1000) for _ in range(200)]\nfor n in (100, 200):\n    print(n, merge_cost(a[:n], False)[1], merge_cost(a[:n], True)[1])\n# → 100 166650 9504\n# → 200 1333300 39253      (기본 ≈ n³/6, Knuth ≈ n²)\n~~~\n\n## 6. 실무 연결\n- 유전체 정렬(BWA·minimap2 등)은 대역(band) 제한 DP와 SIMD 병렬로 표 계산을 가속 — 같은 계열 최적화.\n- 시계열·로그를 k개 구간으로 나누는 분할(변화점 탐지, 히스토그램 버킷 경계)은 분할정복 최적화·CHT가 쓰이는 형태.\n- 슬라이딩 창 최대/최소(단조 덱)는 레이트 리미터·이동 최대 지연 모니터링에도 그대로 쓰임.\n\n> 기술사 포인트: 최적화 기법은 이름보다 \"어떤 점화식 형태에서, 어떤 단조성·볼록성 조건으로, 몇에서 몇으로 줄이는가\"를 표로 쓰는 것이 핵심이다. 조건을 검증하지 않고 쓰면 오답이 나므로 브루트포스 대조 검증을 함께 언급하라.",
 "sum": "DP 최적화는 상태 공간은 그대로 두고 공간(롤링 배열, 히르슈버그 O(m+n))이나 전이 비용(단조 덱 O(n), 볼록 껍질 트릭 O(n), 분할정복 최적화 O(kn log n), Knuth O(n²))을 줄이는 기법이다. 각 기법은 슬라이딩 창, 직선 최솟값, 최적 분할점의 단조성, 사각 부등식 같은 조건이 있어야 쓸 수 있다. 비트 병렬은 표 한 열을 워드 하나로 처리해 상수를 워드 크기만큼 줄인다.",
 "essay": {
  "q": "동적계획법 최적화 기법에 대하여 가. 공간 최적화(롤링 배열, 히르슈버그 알고리즘)의 원리와 복잡도 나. 전이 최적화(단조 덱, 볼록 껍질 트릭, 분할정복 최적화, Knuth 최적화)의 적용 조건과 복잡도 다. 기법 선택 기준과 실무 적용",
  "intro": "상태 수를 줄일 수 없을 때 공간과 전이 비용을 줄여 DP를 대규모 입력에 적용 가능하게 만드는 기법군임.",
  "body": [
   "롤링 배열(직전 행 의존)과 해 복원 한계, 히르슈버그: 중간 행 분할정복으로 공간 O(m+n)·시간 ≤ 2mn",
   "단조 덱: 슬라이딩 창 최댓값, 분할상환 ≤ 2n / CHT: 직선 하한 포락선, 단조 시 O(n)",
   "분할정복 최적화: opt 단조성, O(kn log n) / Knuth: 사각 부등식·단조성, opt[i][j−1] ≤ opt[i][j] ≤ opt[i+1][j], O(n²)",
   "선택표(형태·조건·개선·사례)와 비트 병렬, 유전체 정렬·시계열 분할 적용"
  ],
  "concl": "조건 검증(사각 부등식·단조성) 후 적용하고 브루트포스 대조로 확인하는 절차까지 제시하는 것이 실무형 결론임.",
  "kw": [
   "롤링 배열",
   "히르슈버그",
   "단조 덱",
   "볼록 껍질 트릭",
   "분할정복 최적화",
   "Knuth 최적화",
   "사각 부등식",
   "분할상환",
   "비트 병렬"
  ]
 },
 "rel": [
  "dt-dp-classic",
  "dt-dp-advanced",
  "fd-amortized"
 ]
}
);
