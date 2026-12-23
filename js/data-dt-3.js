/* 알고리즘 코넬 노트 데이터 (dt3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "dt-backtracking",
 "s": "dt",
 "area": "탐색 전략",
 "title": "백트래킹",
 "kw": [
  "상태 공간 트리",
  "유망성 검사",
  "가지치기",
  "N-Queens",
  "부분집합 합",
  "제약 충족 문제",
  "MRV·전방 검사",
  "DPLL·CDCL"
 ],
 "cues": [
  [
   "백트래킹(Backtracking)의 정의와 완전 탐색(브루트포스)과의 차이는?",
   "해를 한 원소씩 확장하며 상태 공간 트리를 DFS로 탐색하다가, 현재 부분해가 해로 이어질 수 없으면(유망하지 않으면) 그 서브트리 전체를 버리고 부모로 되돌아가는 기법이다. 브루트포스는 모든 완성 후보를 만든 뒤 검사하지만, 백트래킹은 부분해 단계에서 검사해 가지치기한다. 최악 복잡도는 같아도(지수) 실제 방문 노드 수가 수천~수만 배 줄어든다(8-Queens: 완전 8진 트리 약 1,917만 노드 → 2,057 노드)."
  ],
  [
   "유망성 함수(promising)의 역할과 N-Queens에서 O(1)로 검사하는 방법은?",
   "유망성 함수는 부분해가 제약을 아직 어기지 않았고 해로 완성될 가능성이 있는지 판정해, 거짓이면 하위 탐색을 생략하게 한다. N-Queens는 한 행에 하나씩 놓으므로 열·대각선만 보면 되며, 사용 중인 열 집합, r−c(↘ 대각), r+c(↗ 대각) 집합을 유지하면 각 칸 검사가 O(1)이다. 비트마스크로 구현하면 더 빠르다."
  ],
  [
   "백트래킹의 시간 복잡도는 어떻게 분석·추정하는가?",
   "① 최악은 상태 공간 트리 크기: 부분집합형 O(2ⁿ), 순열형 O(n!), m-색칠 O(mⁿ)에 노드당 검사 비용을 곱한다. ② 가지치기 효과는 입력에 따라 달라 이론식으로 구하기 어렵다. ③ 그래서 무작위 경로를 몇 번 따라가며 각 수준의 분기 수를 곱해 트리 크기를 추정하는 몬테카를로 추정(Knuth, 1975)이나 노드 카운터 실측을 쓴다."
  ],
  [
   "제약 충족 문제(CSP)의 구성과 MRV·LCV·전방 검사·아크 일관성의 의미는?",
   "CSP는 변수 X, 도메인 D, 제약 C로 정의된다. ① MRV(최소 잔여값): 남은 값이 가장 적은 변수를 먼저 골라 실패를 빨리 드러낸다(fail-first). ② LCV(최소 제약값): 이웃의 선택지를 가장 적게 줄이는 값부터 시도한다. ③ 전방 검사: 값 할당 직후 이웃 도메인에서 충돌 값을 지우고 빈 도메인이 생기면 즉시 되돌아간다. ④ 아크 일관성(AC-3): 모든 제약 쌍에 대해 지지값 없는 값을 반복 제거하는 더 강한 전파다."
  ],
  [
   "SAT 솔버의 DPLL·CDCL은 백트래킹과 어떤 관계인가?",
   "DPLL(1962)은 변수에 참/거짓을 할당하는 백트래킹에 단위 전파(unit propagation)와 순수 리터럴 제거라는 전파를 더한 것이다. CDCL은 충돌이 나면 원인을 분석해 학습 절(learned clause)을 추가하고, 원인이 된 결정 수준까지 비연대기적으로 뛰어 되돌아간다(backjumping). 같은 실패를 반복하지 않게 하는 이 학습 덕분에 수백만 변수 규모의 산업용 인스턴스를 푼다."
  ],
  [
   "백트래킹, 분기 한정, 동적계획법은 언제 각각 고르는가?",
   "① 모든 해 열거나 가능해 하나 찾기(결정 문제)이고 제약이 강해 가지치기가 잘 되면 백트래킹을 쓴다. ② 최적화 문제이고 좋은 상한·하한을 계산할 수 있으면 분기 한정을 쓴다. ③ 부분문제가 중복되고 상태 수가 다항(또는 의사다항, 예: 배낭 O(nW))이면 동적계획법이 낫다. 큰 실무 문제는 셋을 섞거나 CP·SAT·MIP 솔버에 맡긴다."
  ]
 ],
 "notes": "## 1. 정의\n- 백트래킹(Backtracking): 해를 (x₁, x₂, …, xₙ) 벡터로 보고 한 성분씩 정하며 **상태 공간 트리**를 깊이 우선(DFS)으로 탐색하다가, 부분해가 **유망하지 않으면** 그 아래를 보지 않고 부모로 되돌아가는 체계적 탐색 기법.\n- 핵심 요소: ① 해 공간 표현(상태 공간 트리) ② 유망성 함수(promising) ③ 되돌림(상태 복원).\n- 완전 탐색과 최악 복잡도는 같지만, **부분해 단계에서 검사**하기 때문에 실제 방문 노드가 크게 준다.\n\n## 2. 동작 원리\n~~~text\nprocedure BACKTRACK(부분해 x[1..k])\n    if x가 완전한 해 then 출력(또는 개수 증가); return\n    for each 후보 c in 다음 성분의 후보들\n        if PROMISING(x[1..k] + c) then       // 유망성 검사\n            x[k+1] ← c                        // 선택\n            BACKTRACK(x[1..k+1])              // 탐색\n            x[k+1] 해제                        // 되돌림(상태 복원)\n~~~\n- 재귀 깊이 = 해 길이 n → 보조 공간 O(n). 상태를 복사하지 않고 넣었다 빼는 방식이 메모리·속도 모두 유리.\n\n## 3. 대표 문제: N-Queens와 부분집합 합\n- N-Queens: 행마다 퀸 하나 → 해는 열 번호 순열. 열·두 대각선 집합으로 O(1) 유망성 검사.\n~~~python\ndef queens(n):\n    cols, d1, d2 = set(), set(), set()   # 열, ↘대각(r-c), ↗대각(r+c)\n    sol, cnt, nodes = [], 0, 0\n    def place(r):\n        nonlocal cnt, nodes\n        nodes += 1\n        if r == n:\n            cnt += 1\n            if cnt == 1: sol.append(tuple(board))\n            return\n        for c in range(n):\n            if c in cols or r - c in d1 or r + c in d2:\n                continue                  # 유망하지 않음 → 가지치기\n            cols.add(c); d1.add(r - c); d2.add(r + c); board.append(c)\n            place(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c); board.pop()\n    board = []\n    place(0)\n    return cnt, nodes, sol[0]\n\nfor n in (4, 6, 8):\n    cnt, nodes, first = queens(n)\n    full = sum(n**k for k in range(n + 1))   # 가지치기 없는 완전 n진 트리 노드 수\n    print(n, cnt, nodes, full, first)\n# 실행 결과\n# → 4 2 17 341 (1, 3, 0, 2)\n# → 6 4 153 55987 (1, 3, 5, 0, 2, 4)\n# → 8 92 2057 19173961 (0, 4, 7, 5, 2, 6, 1, 3)\n~~~\n- 8-Queens: 해 92개, 방문 노드 2,057개. 가지치기 없는 완전 8진 트리(1,917만 노드)나 순열 트리(∑8!/(8−k)! = 109,601 노드)보다 훨씬 작다.\n- 부분집합 합(합이 M인 부분집합): 오름차순 정렬 후 두 조건으로 가지치기. ① s + 남은 합 < M (끝까지 다 넣어도 모자람) ② s + w[i] > M (가장 작은 다음 원소도 초과 → 이후 원소도 모두 초과).\n~~~python\nimport itertools, random\n\ndef subset_sum(w, M):\n    w = sorted(w)                       # 오름차순 정렬 → 다음 원소도 못 넣으면 이후도 불가\n    res, nodes = [], 0\n    def bt(i, s, rest, pick):\n        nonlocal nodes\n        nodes += 1\n        if s == M:\n            res.append(list(pick)); return\n        if i == len(w) or s + rest < M or s + w[i] > M:\n            return                      # 유망성 검사 실패 → 되돌아감\n        pick.append(w[i]); bt(i + 1, s + w[i], rest - w[i], pick); pick.pop()\n        bt(i + 1, s, rest - w[i], pick)\n    bt(0, 0, sum(w), [])\n    return res, nodes\n\nres, nodes = subset_sum([5, 6, 10, 11, 16], 21)\nprint(res, nodes)\n\nrandom.seed(1)\nfor _ in range(300):                    # 브루트포스(2ⁿ)와 해 개수 비교\n    w = [random.randint(1, 20) for _ in range(random.randint(1, 10))]\n    M = random.randint(1, 60)\n    brute = sum(1 for r in range(len(w) + 1)\n                for c in itertools.combinations(w, r) if sum(c) == M)\n    assert len(subset_sum(w, M)[0]) == brute\nprint('300개 무작위 입력 검증 통과')\n# 실행 결과\n# → [[5, 6, 10], [5, 16], [10, 11]] 25\n# → 300개 무작위 입력 검증 통과\n~~~\n- 5개 원소의 완전 이진 트리 노드는 2⁶−1 = 63개인데 25개만 방문했다.\n\n## 4. 복잡도 분석\n| 문제 | 상태 공간 | 최악 시간 | 대표 가지치기 |\n|---|---|---|---|\n| N-Queens | 순열 트리 | O(n!) | 열·대각 충돌 |\n| 부분집합 합 | 이진 트리 | O(2ⁿ) | 남은 합·정렬 |\n| m-색칠 | m진 트리 | O(mⁿ·n) | 인접 정점 동색 |\n| 해밀턴 경로 | 순열 트리 | O(n!) | 방문·인접 여부 |\n| 순열·조합 생성 | 순열·조합 트리 | O(n·n!), O(C(n,k)·k) | (출력 자체가 지수) |\n- 가지치기 효과는 입력 의존 → 이론식 대신 **노드 카운터 실측** 또는 Knuth(1975)의 몬테카를로 트리 크기 추정을 쓴다.\n- 최악이 지수인 이유: 부분집합 합·해밀턴 경로·그래프 색칠은 NP-완전이라 다항 알고리즘이 알려져 있지 않다.\n\n## 5. 제약 충족 문제(CSP)와 휴리스틱\n- CSP = (변수, 도메인, 제약). 스도쿠·시간표·지도 색칠·설정(configuration) 문제.\n- 변수 순서 MRV(남은 값 최소), 동률이면 차수 휴리스틱. 값 순서 LCV. 전파: 전방 검사 → 아크 일관성(AC-3).\n~~~python\nimport random\n\ndef color(adj, k, smart):\n    n, asg, nodes = len(adj), {}, 0\n    dom = {v: set(range(k)) for v in range(n)}\n    def bt():\n        nonlocal nodes\n        nodes += 1\n        if len(asg) == n: return True\n        free = [v for v in range(n) if v not in asg]\n        # MRV: 남은 값이 가장 적은 변수 먼저 (동률이면 차수 큰 것)\n        v = min(free, key=lambda x: (len(dom[x]), -len(adj[x]))) if smart else free[0]\n        for c in sorted(dom[v]):\n            if any(asg.get(u) == c for u in adj[v]): continue\n            asg[v] = c\n            removed = []\n            if smart:                     # 전방 검사: 이웃 도메인에서 c 제거\n                for u in adj[v]:\n                    if u not in asg and c in dom[u]:\n                        dom[u].discard(c); removed.append(u)\n                ok = all(dom[u] for u in adj[v] if u not in asg)\n            else:\n                ok = True\n            if ok and bt(): return True\n            for u in removed: dom[u].add(c)\n            del asg[v]\n        return False\n    return bt(), nodes, dict(asg)\n\nrandom.seed(3)\nn = 30\nadj = [set() for _ in range(n)]\nfor _ in range(45):\n    a, b = random.sample(range(n), 2); adj[a].add(b); adj[b].add(a)\nfor smart in (False, True):\n    ok, nodes, asg = color(adj, 3, smart)\n    assert ok and all(asg[a] != asg[b] for a in range(n) for b in adj[a])\n    print('MRV+FC' if smart else '단순', nodes)\n# 실행 결과\n# → 단순 9083\n# → MRV+FC 31\n~~~\n- 같은 그래프(30정점, 3색)에서 단순 백트래킹은 9,083 노드, MRV+전방 검사는 되돌림 없이 31 노드. 순서와 전파가 지수적 차이를 만든다.\n\n## 6. SAT 솔버로의 확장\n- DPLL = 백트래킹 + 단위 전파 + 순수 리터럴 제거.\n- CDCL = DPLL + 충돌 분석·절 학습 + 비연대기적 되돌림(backjumping) + 재시작 + VSIDS 같은 활동도 기반 변수 선택.\n- 같은 충돌을 다시 겪지 않도록 \"왜 실패했는지\"를 지식으로 남긴다는 점이 단순 백트래킹과의 본질적 차이다.\n\n## 7. 실무 연결\n- 패키지 의존성 해석: uv는 PubGrub(pubgrub-rs)을 써서 충돌 원인을 비호환(incompatibility)으로 기록하고 되돌아간다. 문서는 의존성 해석이 SAT와 동치인 NP-완전 문제라고 밝힌다.\n- 정규식 엔진: 백트래킹 엔진은 (a+)+ 같은 패턴에서 지수 시간이 걸려 ReDoS 취약점이 된다. RE2·Rust regex는 오토마타 방식으로 선형 시간을 보장한다.\n- 스케줄링·설정 검증: OR-Tools CP-SAT 같은 제약 솔버 내부도 탐색 + 전파 + 학습 구조다.\n\n> 기술사 포인트: \"상태 공간 트리 → 유망성 함수 → 가지치기 효과(노드 수 수치)\" 순서로 쓰고, N-Queens 4×4 트리 그림과 MRV·전방 검사·CDCL 확장을 덧붙이면 단순 정의형 답안과 차별화된다.",
 "sum": "백트래킹은 상태 공간 트리를 DFS로 탐색하며 유망하지 않은 부분해의 서브트리를 가지치기하는 기법으로, 최악은 지수 시간이지만 실제 방문 노드를 크게 줄인다. 변수·값 순서(MRV·LCV)와 제약 전파(전방 검사·AC-3)가 효율을 좌우하고, SAT의 DPLL·CDCL은 여기에 전파와 충돌 학습을 더한 확장이다.",
 "essay": {
  "q": "백트래킹(Backtracking)에 대하여 가. 상태 공간 트리와 유망성 함수의 개념 나. 4-Queens 문제의 탐색 과정과 가지치기 효과 다. 제약 충족 문제에서의 성능 향상 기법(MRV, 전방 검사)과 SAT 솔버(DPLL, CDCL)와의 관계를 설명하시오.",
  "intro": "조합 탐색 문제는 해 공간이 지수적으로 커지므로, 부분해 단계에서 가망 없는 가지를 잘라내는 백트래킹이 완전 탐색의 실용적 대안이 된다.",
  "body": [
   "상태 공간 트리(해 벡터, 순열·부분집합 트리)와 유망성 함수, DFS·되돌림 의사코드, 보조 공간 O(n)",
   "4-Queens 트리 추적(해 (2,4,1,3)·(3,1,4,2)), 열·대각선 O(1) 검사, 방문 노드 17개 vs 완전 트리 341개, 최악 O(n!)",
   "CSP 휴리스틱: MRV·차수·LCV, 전방 검사·AC-3, 실측 노드 수 비교(9,083 → 31)",
   "DPLL(단위 전파)·CDCL(절 학습·backjumping)과 실무(패키지 의존성 해석, CP-SAT, ReDoS)"
  ],
  "concl": "백트래킹은 최악 복잡도를 바꾸지 못하지만, 순서 휴리스틱·전파·학습을 결합하면 NP-완전 문제의 실무 인스턴스를 풀 수 있으므로 문제 구조에 맞는 가지치기 설계가 핵심 역량이다.",
  "kw": [
   "상태 공간 트리",
   "유망성",
   "가지치기",
   "DFS",
   "N-Queens",
   "MRV",
   "전방 검사",
   "DPLL",
   "CDCL"
  ]
 },
 "rel": [
  "dt-branch-bound",
  "ap-np-reduction",
  "dt-dp"
 ]
},
{
 "id": "dt-branch-bound",
 "s": "dt",
 "area": "탐색 전략",
 "title": "분기 한정법",
 "kw": [
  "한계 함수",
  "상한·하한",
  "최선 우선 탐색",
  "LP 완화",
  "0/1 배낭",
  "축소 행렬",
  "분기 절단",
  "MIP 갭"
 ],
 "cues": [
  [
   "분기 한정법(Branch and Bound)의 정의와 백트래킹과의 차이는?",
   "최적화 문제의 해 공간을 부분 문제로 나누고(분기), 각 노드에서 그 아래 해들이 낼 수 있는 최선 값의 한계(bound)를 계산해 현재 최적해(incumbent)보다 나을 수 없으면 가지치기하는(한정) 기법이다. 백트래킹은 제약 위반(가능성)으로 자르고 주로 DFS인 반면, 분기 한정은 목적함수 한계로 자르며 BFS·DFS·최선 우선 등 탐색 순서를 고를 수 있다."
  ],
  [
   "최소화 문제에서 한계 함수가 갖춰야 할 조건과 가지치기 규칙은?",
   "① 유효성: 노드의 하한 lb는 그 서브트리 모든 가능해 비용 이하여야 한다(낙관적 추정). ② 가지치기: lb ≥ 현재 최적값이면 버린다. ③ 단단함(tightness): 실제 최적값에 가까울수록 많이 자르지만 계산 비용이 커지므로 절충한다. 최대화 문제는 상한 ub ≤ 현재 최적값일 때 버린다."
  ],
  [
   "탐색 순서 BFS·DFS·최선 우선의 장단점은?",
   "① 최선 우선(한계가 가장 좋은 노드 먼저): 확장 노드 수가 가장 적지만 우선순위 큐가 지수적으로 커질 수 있다. ② DFS: 메모리 O(깊이)이고 빨리 완성해를 얻어 incumbent를 일찍 확보하지만, 나쁜 가지에 오래 머물 수 있다. ③ BFS: 구현이 단순하지만 메모리와 노드 수가 가장 크다. 실무 MIP 솔버는 DFS로 가능해를 빨리 찾다가 최선 우선으로 전환하는 혼합 전략을 쓴다."
  ],
  [
   "0/1 배낭 분기 한정에서 상한은 어떻게 계산하고 왜 유효한가?",
   "가치/무게 비율 내림차순으로 정렬한 뒤, 현재 노드 이후 항목을 탐욕적으로 담고 마지막 항목은 남은 용량만큼 분할해 더한 값(분할 배낭 최적값)을 상한으로 쓴다. 분할 배낭은 0/1 제약을 완화한 LP 완화이므로 그 최적값은 0/1 최적값 이상이 보장된다. 계산은 O(n)이다(예: W=16, (40,2)(30,5)(50,10)(10,5) → 루트 상한 115, 최적 90)."
  ],
  [
   "TSP 분기 한정의 축소 행렬(reduced matrix) 하한은 어떻게 구하는가?",
   "비용 행렬의 각 행에서 최솟값을 빼고, 다시 각 열에서 최솟값을 빼면 모든 행·열에 0이 생기며 뺀 합이 하한이 된다(모든 도시는 정확히 한 번 나가고 한 번 들어와야 하므로). 간선 (i,j)를 선택한 자식은 i행·j열을 ∞로, j→출발 간선을 ∞로 만든 뒤 다시 축소하며, 하한 = 부모 하한 + 축소 행렬의 (i,j) 값 + 추가 축소량이다."
  ],
  [
   "정수 선형 계획(MILP) 솔버에서 분기 한정은 어떻게 쓰이는가?",
   "① 정수 조건을 뺀 LP 완화를 풀어 하한(최소화)을 얻는다. ② 해가 분수인 변수 x를 골라 x ≤ ⌊v⌋, x ≥ ⌈v⌉ 두 자식으로 분기한다. ③ 절단 평면(Gomory 등)을 추가해 완화를 단단하게 하는 분기 절단(branch and cut), 휴리스틱으로 incumbent를 찾는 기법을 결합한다. ④ (incumbent − 최선 하한)/incumbent인 MIP 갭이 목표 이하가 되면 멈춘다."
  ]
 ],
 "notes": "## 1. 정의\n- 분기 한정법(Branch and Bound, B&B): 최적화 문제의 해 공간을 부분 문제로 **분기**하고, 각 부분 문제의 목적값 **한계(bound)** 를 계산해 현재 최적해(incumbent)보다 좋을 수 없는 노드를 **한정(가지치기)** 하는 기법. Land & Doig(1960)가 정수 계획법에, Little 등(1963)이 TSP에 적용했다.\n- 구성 요소: ① 분기 규칙 ② 한계 함수(최대화는 상한, 최소화는 하한) ③ 탐색 순서 ④ 초기 incumbent(탐욕 해 등).\n\n## 2. 백트래킹과 비교\n| 구분 | 백트래킹 | 분기 한정 |\n|---|---|---|\n| 대상 | 결정·열거 문제(모든 해, 가능해) | 최적화 문제 |\n| 가지치기 기준 | 제약 위반(유망성) | 한계 ≤(≥) 현재 최적값 |\n| 탐색 순서 | 주로 DFS | BFS·DFS·최선 우선 |\n| 필요 정보 | 제약 | 목적함수의 낙관적 추정 |\n| 메모리 | O(깊이) | 최선 우선은 지수적일 수 있음 |\n\n## 3. 0/1 배낭 최선 우선 분기 한정\n- 항목을 가치/무게 비율 내림차순 정렬. 상한 = 현재 이익 + 남은 항목을 탐욕적으로 담고 마지막 하나는 분할해 담은 값(**분할 배낭 = LP 완화**, O(n)).\n- 정렬 후 (40,2) (30,5) (50,10) (10,5), W=16. 루트 상한 = 40 + 30 + 50×9/10 = 115.\n~~~python\nimport heapq, random\nfrom collections import deque\n\ndef knap_bb(p, w, W, order='best', trace=False):\n    idx = sorted(range(len(p)), key=lambda i: p[i] / w[i], reverse=True)\n    p = [p[i] for i in idx]; w = [w[i] for i in idx]; n = len(p)\n    def bound(i, prof, wt):              # 분할 배낭(탐욕) LP 완화 상한\n        if wt > W: return -1\n        b, cap = prof, W - wt\n        while i < n and w[i] <= cap:\n            b += p[i]; cap -= w[i]; i += 1\n        return b + (p[i] * cap / w[i] if i < n else 0)\n    best, nodes = 0, 0\n    pq = [(-bound(0, 0, 0), 0, 0, 0)]    # (-상한, 레벨, 이익, 무게)\n    if order == 'bfs': pq = deque(pq)\n    while pq:\n        nb, i, prof, wt = (heapq.heappop(pq) if order == 'best' else\n                          pq.popleft() if order == 'bfs' else pq.pop())\n        nodes += 1\n        if trace: print(f'  꺼냄 L{i} 이익={prof} 무게={wt} 상한={-nb:g} best={best}')\n        if -nb <= best or i == n: continue   # 한정: 상한 ≤ 현재 최적 → 가지치기\n        for take in ((0, 1) if order == 'dfs' else (1, 0)):  # DFS는 '담기'를 먼저 꺼내도록\n            np_, nw = prof + p[i] * take, wt + w[i] * take\n            if nw > W: continue\n            best = max(best, np_)\n            b = bound(i + 1, np_, nw)\n            if b > best:\n                item = (-b, i + 1, np_, nw)\n                heapq.heappush(pq, item) if order == 'best' else pq.append(item)\n    return best, nodes\n\nprint(knap_bb([40, 30, 50, 10], [2, 5, 10, 5], 16, trace=True))\n\ndef knap_dp(p, w, W):\n    d = [0] * (W + 1)\n    for pi, wi in zip(p, w):\n        for c in range(W, wi - 1, -1): d[c] = max(d[c], d[c - wi] + pi)\n    return d[W]\n\nrandom.seed(5)\ntot = {'best': 0, 'dfs': 0, 'bfs': 0}\nfor _ in range(200):\n    n = 18\n    w = [random.randint(10, 60) for _ in range(n)]\n    p = [wi + random.randint(-5, 15) for wi in w]       # 상관 있는(어려운) 인스턴스\n    W = sum(w) // 2\n    opt = knap_dp(p, w, W)\n    for o in tot:\n        best, nodes = knap_bb(p, w, W, o)\n        assert best == opt; tot[o] += nodes\nprint({o: v // 200 for o, v in tot.items()}, '완전 트리', 2 ** 19 - 1)\n# 실행 결과\n# →   꺼냄 L0 이익=0 무게=0 상한=115 best=0\n# →   꺼냄 L1 이익=40 무게=2 상한=115 best=40\n# →   꺼냄 L2 이익=70 무게=7 상한=115 best=70\n# →   꺼냄 L2 이익=40 무게=2 상한=98 best=70\n# →   꺼냄 L3 이익=90 무게=12 상한=98 best=90\n# →   꺼냄 L1 이익=0 무게=0 상한=82 best=90\n# →   꺼냄 L3 이익=70 무게=7 상한=80 best=90\n# → (90, 7)\n# → {'best': 72, 'dfs': 79, 'bfs': 856} 완전 트리 524287\n~~~\n- 최선 우선은 노드 7개를 꺼내고 최적 90(항목 1·3)을 증명했다.\n- 상관된 18개 항목 인스턴스 200개 평균: 최선 우선 72, DFS 79, BFS 856 노드(완전 트리 52만 노드). DFS는 좋은 incumbent를 빨리 얻어 최선 우선에 근접하고, BFS는 incumbent가 늦어 많이 확장한다.\n\n## 4. TSP: 축소 행렬 하한\n- 행 축소 + 열 축소의 합 = 하한(모든 도시는 정확히 한 번 나가고 한 번 들어와야 한다).\n- 간선 (i, j) 선택 → i행·j열을 ∞, j→출발을 ∞로 두고 재축소. 자식 하한 = 부모 하한 + M[i][j] + 추가 축소량.\n~~~python\nimport heapq, itertools, random\nINF = float('inf')\n\ndef reduce(M):                          # 행·열 최솟값을 빼고 그 합(하한 증가분) 반환\n    M = [row[:] for row in M]; cost = 0\n    for r in M:\n        m = min(r)\n        if 0 < m < INF: cost += m; r[:] = [x - m for x in r]\n    for c in range(len(M)):\n        m = min(r[c] for r in M)\n        if 0 < m < INF:\n            cost += m\n            for r in M: r[c] -= m\n    return M, cost\n\ndef tsp_bb(D):\n    n = len(D)\n    M0, lb0 = reduce(D)\n    pq, best, tour, nodes = [(lb0, [0], M0)], INF, None, 0\n    while pq:\n        lb, path, M = heapq.heappop(pq); nodes += 1\n        if lb >= best: continue                 # 한정\n        i = path[-1]\n        if len(path) == n:                      # 잎: 실제 투어 비용으로 갱신\n            c = sum(D[a][b] for a, b in zip(path, path[1:] + [0]))\n            if c < best: best, tour = c, path + [0]\n            continue\n        for j in range(n):\n            if j in path or M[i][j] == INF: continue\n            C = [row[:] for row in M]\n            for k in range(n): C[i][k] = INF; C[k][j] = INF   # i행·j열 제거\n            C[j][0] = INF                                     # 조기 복귀 금지\n            C, red = reduce(C)\n            child = lb + M[i][j] + red        # 하한 = 부모 하한 + 축소 후 간선비 + 추가 축소량\n            if child < best: heapq.heappush(pq, (child, path + [j], C))\n    return best, [v + 1 for v in tour], nodes, lb0\n\nD = [[INF, 20, 30, 10, 11],\n     [15, INF, 16, 4, 2],\n     [3, 5, INF, 2, 4],\n     [19, 6, 18, INF, 3],\n     [16, 4, 7, 16, INF]]\ndef brute(D):\n    n = len(D)\n    return min(sum(D[a][b] for a, b in zip((0,) + p, p + (0,)))\n               for p in itertools.permutations(range(1, n)))\n\nbest, tour, nodes, lb0 = tsp_bb(D)\nprint(lb0, best, tour, nodes)\n\nrandom.seed(2)\ntot = 0\nfor _ in range(30):                      # 7개 도시 비대칭 TSP: 브루트포스와 비교\n    n = 7\n    R = [[INF if i == j else random.randint(1, 50) for j in range(n)] for i in range(n)]\n    b, _, nd, _ = tsp_bb(R)\n    assert b == brute(R); tot += nd\nprint('평균 노드', tot // 30, '/ 완전 트리', 1957)   # 1957 = ∑ 6!/(6-k)!\n# 실행 결과\n# → 25 28 [1, 4, 2, 5, 3, 1] 11\n# → 평균 노드 33 / 완전 트리 1957\n~~~\n- 5개 도시 예: 루트 하한 25, 최적 28(1→4→2→5→3→1), 꺼낸 노드 11개. 7개 도시 30개 인스턴스 평균 33 노드(완전 트리 1,957 노드)로 브루트포스와 같은 답을 냈다.\n- 더 단단한 하한: 1-트리(Held-Karp 라그랑주 완화), LP 완화 + 부분 순회 제거 절단. Concorde는 분기 절단으로 수만 도시 TSP의 최적성을 증명한다.\n\n## 5. 정수 선형 계획(MILP) 솔버\n~~~text\nB&B(MILP):\n  incumbent ← +∞ (휴리스틱 해가 있으면 그 값)\n  큐 ← {원 문제}\n  while 큐가 비어 있지 않음:\n      P ← 큐에서 선택(최선 하한 / DFS)\n      LP 완화 풀기 → 값 z, 해 x\n      if 불가능 or z ≥ incumbent: 가지치기\n      elif x가 모두 정수: incumbent ← z\n      else: 분수 변수 xⱼ = v 선택 → P ∧ xⱼ ≤ ⌊v⌋,  P ∧ xⱼ ≥ ⌈v⌉ 추가\n  종료 조건: MIP 갭 = (incumbent − 최선 하한) / |incumbent| ≤ 허용치\n~~~\n- 실무 솔버(Gurobi, CPLEX, HiGHS, SCIP)는 전처리, 절단 평면(Gomory·커버 부등식), 강한 분기·의사비용 분기, 프라이멀 휴리스틱을 결합한 **분기 절단(branch and cut)** 이다.\n- OR-Tools CP-SAT는 제약 전파 + 절 학습 + LP 완화를 함께 쓰는 하이브리드다.\n\n## 6. 실무 연결과 한계\n- 클라우드 비용 최적화(인스턴스 조합 선택), 배치 작업·회의실 배정, 네트워크 설계, 공급망 계획을 MILP로 모델링해 B&B 기반 솔버로 푼다. 쿠버네티스 기본 스케줄러는 파드 단위 탐욕 점수 방식이므로 전역 최적 배치가 필요하면 별도 최적화가 필요하다.\n- 한계: 최악은 여전히 지수. 한계가 느슨하면 백트래킹과 다를 바 없다. 시간 제한을 두고 \"현재 해 + 갭\"을 보고하는 **anytime** 성질이 실무 가치다.\n\n> 기술사 포인트: 분기 한정 답안은 \"한계 함수의 유효성(완화 문제의 최적값이 원 문제의 한계)\"을 반드시 쓰고, 0/1 배낭 상태 공간 트리에 각 노드의 (이익, 무게, 상한)을 적어 가지치기 지점을 표시하면 고득점 구조가 된다.",
 "sum": "분기 한정법은 최적화 문제를 부분 문제로 분기하고, 완화 문제로 구한 한계가 현재 최적값보다 나을 수 없는 노드를 가지치기한다. 0/1 배낭은 분할 배낭 상한, TSP는 축소 행렬 하한을 쓰며, 탐색 순서(최선 우선·DFS)와 한계의 단단함이 효율을 좌우한다. MILP 솔버의 분기 절단이 대표적 실무 구현이다.",
 "essay": {
  "q": "분기 한정법(Branch and Bound)에 대하여 가. 개념과 백트래킹과의 차이 나. 0/1 배낭 문제(W=16, (이익,무게)=(40,2),(30,5),(50,10),(10,5))의 최선 우선 탐색 과정 다. 정수 선형 계획 솔버에서의 활용과 한계를 설명하시오.",
  "intro": "NP-hard 최적화 문제에서 최적해를 보장하면서 탐색량을 줄이려면, 부분 문제의 목적값 한계를 이용해 나쁜 가지를 미리 제거하는 분기 한정법이 필요하다.",
  "body": [
   "분기·한정·탐색 순서·incumbent 개념, 한계 함수의 유효성(완화 문제), 백트래킹과의 비교표",
   "비율 정렬, 분할 배낭 상한(루트 115), 노드별 (이익, 무게, 상한) 추적표와 최적 90, 최선 우선·DFS·BFS 노드 수 비교",
   "TSP 축소 행렬 하한(루트 25 → 최적 28)과 1-트리 하한",
   "MILP: LP 완화·분수 변수 분기·절단 평면·MIP 갭, Gurobi·HiGHS·CP-SAT 활용과 최악 지수 한계"
  ],
  "concl": "분기 한정의 성능은 한계의 단단함과 초기 해의 품질에 달려 있으므로, 실무에서는 좋은 모델링(단단한 정식화)과 휴리스틱 초기 해, 시간 제한·갭 기준을 함께 설계해야 한다.",
  "kw": [
   "분기",
   "한정",
   "한계 함수",
   "incumbent",
   "최선 우선",
   "분할 배낭",
   "LP 완화",
   "축소 행렬",
   "MIP 갭"
  ]
 },
 "rel": [
  "dt-backtracking",
  "dt-dp-classic",
  "dt-approx"
 ]
},
{
 "id": "dt-heuristic-search",
 "s": "dt",
 "area": "탐색 전략",
 "title": "휴리스틱 탐색: A*·IDA*·게임 트리",
 "kw": [
  "f=g+h",
  "허용성",
  "일관성",
  "A*",
  "IDA*",
  "빔 서치",
  "알파-베타 가지치기",
  "MCTS·UCT"
 ],
 "cues": [
  [
   "A* 알고리즘의 평가 함수 f(n)=g(n)+h(n)의 의미와 h의 두 극단은?",
   "g(n)은 시작점에서 n까지 실제 비용, h(n)은 n에서 목표까지 추정 비용이며, f가 가장 작은 노드를 먼저 확장한다. h=0이면 다익스트라(균일 비용 탐색)가 되어 최적이지만 모든 방향으로 퍼지고, h=h*(실제 남은 비용)이면 최적 경로 위 노드만 확장한다. 허용적인 범위에서 h가 클수록(정확할수록) 확장 노드가 줄어든다."
  ],
  [
   "허용성과 일관성의 정의, 관계, 그리고 A* 최적성의 근거는?",
   "① 허용성(admissible): 모든 n에서 h(n) ≤ h*(n), 즉 과대평가하지 않는다. ② 일관성(consistent): 모든 간선 (n,n′)에서 h(n) ≤ c(n,n′) + h(n′)이고 h(목표)=0. 일관성은 허용성을 함의한다. ③ 최적성: 차선 목표 G2가 먼저 나온다고 가정하면 최적 경로 위 미확장 노드 n은 f(n) ≤ C* < f(G2)이므로 n이 먼저 꺼내져 모순이다. 일관적이면 f가 경로를 따라 단조 증가해 닫힌 집합을 써도 재확장 없이 최적이다."
  ],
  [
   "좋은 휴리스틱은 어떻게 설계하고 비교하는가?",
   "① 완화 문제(relaxed problem)의 정확한 해가 허용적 휴리스틱이 된다. 8-퍼즐에서 \"타일이 아무 곳으로나 이동\"을 허용하면 잘못 놓인 타일 수(h1), \"인접 칸이면 겹쳐도 이동\"을 허용하면 맨해튼 거리 합(h2)이 나온다. ② 모든 n에서 h2 ≥ h1이면 h2가 지배(dominate)하며 확장 노드가 적다(31수 퍼즐 예: 143,849 → 21,198). ③ 여러 허용 휴리스틱의 max도 허용적이다. ④ 패턴 데이터베이스로 부분 문제의 정확한 비용을 미리 계산한다."
  ],
  [
   "IDA*의 동작 원리와 A* 대비 장단점은?",
   "f 임계값을 h(시작)로 두고 f가 임계값을 넘는 노드는 자르는 깊이 우선 탐색을 반복하며, 매 반복의 임계값을 직전 반복에서 넘었던 f 중 최솟값으로 올린다(Korf, 1985). 메모리가 O(d)로 A*의 지수적 메모리 문제를 해결하고 허용적 h면 최적이다. 대신 중복 상태를 기억하지 않아 재방문이 많고, 비용 값이 다양하면 반복 횟수가 늘어난다."
  ],
  [
   "알파-베타 가지치기의 원리와 최선 경우 복잡도는?",
   "미니맥스 탐색 중 α(MAX가 보장받은 최솟값)와 β(MIN이 보장받은 최댓값)를 전달하며 α ≥ β가 되면 상대가 그 가지를 선택하지 않으므로 나머지 자식을 탐색하지 않는다. 결과값은 미니맥스와 같다. 최선 이동 순서에서 잎 평가 수는 b^⌈d/2⌉ + b^⌊d/2⌋ − 1(Knuth-Moore), 즉 O(b^(d/2))로 같은 시간에 약 두 배 깊이를 볼 수 있고, 무작위 순서는 약 O(b^(3d/4))다."
  ],
  [
   "몬테카를로 트리 탐색(MCTS)의 4단계와 UCT 식은?",
   "① 선택: 루트부터 UCB1 값이 가장 큰 자식을 따라 내려간다. UCT 값 = 평균 보상 Q/N + c·√(ln N_부모 / N). ② 확장: 미방문 자식 노드를 추가한다. ③ 시뮬레이션: 무작위(또는 정책) 플레이아웃으로 결과를 얻는다. ④ 역전파: 경로상 노드의 방문 수와 보상을 갱신한다. 평가 함수 없이도 동작하며, 알파고(2016)는 정책망으로 선택을 유도하고 가치망으로 롤아웃을 보완했다."
  ],
  [
   "빔 서치(Beam Search)의 원리와 LLM 디코딩에서의 쓰임은?",
   "각 단계에서 점수가 높은 상위 k개(빔 폭) 부분 경로만 남기고 나머지를 버리는 너비 제한 최선 우선 탐색이다. 메모리·시간이 O(k·b·d)로 제한되지만 최적성·완전성은 보장되지 않는다. 시퀀스 생성에서는 로그 확률 합이 큰 문장을 찾는 데 쓰며 짧은 문장 편향을 막으려 길이 정규화를 쓴다. 번역·요약처럼 정답이 좁은 작업에 쓰이고, 개방형 생성에서는 반복·단조로움 때문에 top-p 같은 샘플링이 주로 쓰인다."
  ]
 ],
 "notes": "## 1. 개념: 정보 있는 탐색\n- 맹목적 탐색(BFS·DFS·다익스트라)은 목표 방향을 모른다. **휴리스틱 탐색**은 목표까지 남은 비용의 추정치 h(n)를 이용해 유망한 노드부터 확장한다.\n- 최선 우선 탐색의 평가 함수: 탐욕 최선 우선 f = h(빠르지만 비최적), **A*** f = g + h(Hart·Nilsson·Raphael, 1968), 가중 A* f = g + w·h(w > 1, 해 비용 ≤ w·C*).\n\n## 2. A*의 정당성\n- 허용성 h(n) ≤ h*(n): 트리 탐색에서 최적. 근거는 \"최적 경로 위의 미확장 노드 n은 f(n) ≤ C* 이므로 차선 목표(f > C*)보다 먼저 꺼내진다\".\n- 일관성 h(n) ≤ c(n, n′) + h(n′): f가 경로를 따라 단조 비감소 → 노드가 처음 닫힐 때 g가 최적 → 닫힌 집합으로 재확장 없이 그래프 탐색 최적. 일관성 ⇒ 허용성.\n- 복잡도: 최악은 O(b^d) 시간·공간(모든 노드 보관). 실용적 병목은 **메모리**다.\n~~~python\nimport heapq, random\n\ndef astar(grid, s, t, h):\n    R, C = len(grid), len(grid[0])\n    g, pq, closed = {s: 0}, [(h(s, t), 0, s)], set()\n    while pq:\n        f, gs, u = heapq.heappop(pq)\n        if u in closed: continue\n        closed.add(u)                        # 일관적 h → 닫힌 노드는 재확장 불필요\n        if u == t: return gs, len(closed)\n        r, c = u\n        for v in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            if 0 <= v[0] < R and 0 <= v[1] < C and grid[v[0]][v[1]] == '.':\n                if gs + 1 < g.get(v, 1 << 30):\n                    g[v] = gs + 1\n                    heapq.heappush(pq, (gs + 1 + h(v, t), gs + 1, v))\n    return None, len(closed)\n\nzero = lambda a, b: 0                                         # h=0 → 다익스트라\nmanh = lambda a, b: abs(a[0] - b[0]) + abs(a[1] - b[1])        # 허용·일관\nover = lambda a, b: 3 * manh(a, b)                             # 과대평가(비허용)\n\nrandom.seed(4)\nN = 60\ngrid = [['#' if random.random() < 0.25 else '.' for _ in range(N)] for _ in range(N)]\ns, t = (0, 0), (N - 1, N - 1)\ngrid[0][0] = grid[N - 1][N - 1] = '.'\nfor name, h in (('다익스트라', zero), ('A* 맨해튼', manh), ('가중 A* 3h', over)):\n    print(name, astar(grid, s, t, h))\n# 실행 결과\n# → 다익스트라 (118, 2667)\n# → A* 맨해튼 (118, 1029)\n# → 가중 A* 3h (134, 202)\n~~~\n- 60×60 격자(장애물 25%)에서 같은 최적 비용 118을 다익스트라는 2,667개, A*(맨해튼)는 1,029개 노드를 닫아 구했다. 비허용 3h는 202개만 닫았지만 비용 134로 최적이 아니다(가중 A* 보장 범위 ≤ 3·C* 안).\n\n## 3. 휴리스틱 설계와 IDA*\n| 휴리스틱(8-퍼즐) | 완화 내용 | 시작 값 | A* 확장 노드 |\n|---|---|---|---|\n| h=0 | 없음(다익스트라) | 0 | 최대 181,440 상태 |\n| h1 잘못 놓인 타일 수 | 어디로든 이동 가능 | 7 | 143,849 |\n| h2 맨해튼 거리 합 | 인접 칸이면 겹쳐도 이동 | 21 | 21,198 |\n- h2 ≥ h1(지배) → 확장 노드 감소. 여러 허용 휴리스틱의 max도 허용적이다. 패턴 데이터베이스는 15-퍼즐·루빅 큐브에 쓰인다.\n- IDA*(Korf, 1985): f 임계값을 올려 가며 반복하는 깊이 우선. 메모리 O(d).\n~~~python\nimport heapq\n\nGOAL = (1, 2, 3, 4, 5, 6, 7, 8, 0)\ndef nbrs(s):\n    z = s.index(0); r, c = divmod(z, 3)\n    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n        if 0 <= r + dr < 3 and 0 <= c + dc < 3:\n            j = (r + dr) * 3 + c + dc; l = list(s); l[z], l[j] = l[j], l[z]\n            yield tuple(l)\nh1 = lambda s: sum(1 for i, v in enumerate(s) if v and v != GOAL[i])          # 잘못 놓인 타일 수\nh2 = lambda s: sum(abs(i // 3 - (v - 1) // 3) + abs(i % 3 - (v - 1) % 3)      # 맨해튼 거리 합\n                   for i, v in enumerate(s) if v)\n\ndef astar(s, h):\n    g, pq, closed = {s: 0}, [(h(s), 0, s)], set()\n    while pq:\n        _, gs, u = heapq.heappop(pq)\n        if u in closed: continue\n        closed.add(u)\n        if u == GOAL: return gs, len(closed)\n        for v in nbrs(u):\n            if gs + 1 < g.get(v, 99):\n                g[v] = gs + 1; heapq.heappush(pq, (gs + 1 + h(v), gs + 1, v))\n\ndef ida(s, h):\n    cnt = 0\n    def dfs(u, gs, lim, prev):\n        nonlocal cnt\n        cnt += 1\n        f = gs + h(u)\n        if f > lim: return f                 # 임계값 초과 → 다음 임계값 후보\n        if u == GOAL: return -1\n        m = 99\n        for v in nbrs(u):\n            if v != prev:\n                r = dfs(v, gs + 1, lim, u)\n                if r == -1: return -1\n                m = min(m, r)\n        return m\n    lim = h(s)\n    while True:\n        r = dfs(s, 0, lim, None)\n        if r == -1: return lim, cnt          # 반복마다 메모리 O(d)\n        lim = r\n\nstart = (8, 6, 7, 2, 5, 4, 3, 0, 1)          # 최적해 31수(8-퍼즐 최장 사례)\nprint('h1', h1(start), 'h2', h2(start))\nprint('A* h1', astar(start, h1))\nprint('A* h2', astar(start, h2))\nprint('IDA* h2', ida(start, h2))\n# 실행 결과\n# → h1 7 h2 21\n# → A* h1 (31, 143849)\n# → A* h2 (31, 21198)\n# → IDA* h2 (31, 26799)\n~~~\n- IDA*는 26,799번 호출로 A*(21,198 확장)와 비슷한 작업량에 메모리는 깊이(31)만큼만 쓴다. 대신 중복 상태를 다시 방문한다.\n\n## 4. 게임 트리: 미니맥스와 알파-베타\n- 미니맥스: MAX는 자식의 최댓값, MIN은 최솟값을 올린다. 잎 b^d개를 모두 평가.\n- 알파-베타: α(MAX 보장 하한), β(MIN 보장 상한). α ≥ β이면 남은 자식을 자른다. 결과값은 미니맥스와 같다.\n~~~python\nimport random\nfrom functools import lru_cache\n\nB, D = 4, 8\nrandom.seed(3)\nLEAF = [random.randint(-100, 100) for _ in range(B ** D)]\ncnt = 0\n\n@lru_cache(None)\ndef true_val(idx, d, mx):                   # 오라클(정렬용): 서브트리의 정확한 미니맥스 값\n    if d == 0: return LEAF[idx]\n    vals = [true_val(idx * B + k, d - 1, not mx) for k in range(B)]\n    return max(vals) if mx else min(vals)\n\ndef minimax(idx, d, mx):\n    global cnt\n    if d == 0: cnt += 1; return LEAF[idx]\n    vals = [minimax(idx * B + k, d - 1, not mx) for k in range(B)]\n    return max(vals) if mx else min(vals)\n\ndef alphabeta(idx, d, a, b, mx, order=None):\n    global cnt\n    if d == 0: cnt += 1; return LEAF[idx]\n    kids = [idx * B + k for k in range(B)]\n    if order: kids.sort(key=lambda c: true_val(c, d - 1, not mx), reverse=mx)\n    v = -10**9 if mx else 10**9\n    for c in kids:\n        x = alphabeta(c, d - 1, a, b, not mx, order)\n        if mx: v = max(v, x); a = max(a, v)\n        else:  v = min(v, x); b = min(b, v)\n        if a >= b: break                    # 컷오프: 상대가 이 가지를 고르지 않음\n    return v\n\nfor name, f in (('미니맥스', lambda: minimax(0, D, True)),\n                ('알파-베타(무작위 순서)', lambda: alphabeta(0, D, -10**9, 10**9, True)),\n                ('알파-베타(최선 순서)', lambda: alphabeta(0, D, -10**9, 10**9, True, True))):\n    cnt = 0; v = f(); print(name, v, cnt)\nprint('이론 최소', B ** (D // 2) + B ** ((D + 1) // 2) - 1)   # 커누스-무어: b^⌈d/2⌉ + b^⌊d/2⌋ − 1\n# 실행 결과\n# → 미니맥스 -45 65536\n# → 알파-베타(무작위 순서) -45 6721\n# → 알파-베타(최선 순서) -45 511\n# → 이론 최소 511\n~~~\n- b=4, d=8에서 미니맥스 65,536, 무작위 순서 6,721, 최선 순서 511개 잎만 평가했다(이론 최소와 일치). 실전 엔진은 반복 심화 + 전치표 + 킬러 무브로 순서를 최선에 가깝게 만든다.\n\n## 5. MCTS와 빔 서치\n- MCTS: 선택(UCT = Q/N + c·√(ln N_p / N)) → 확장 → 시뮬레이션 → 역전파. 탐험·활용 균형을 UCB1이 맡는다(Kocsis·Szepesvári, 2006). 바둑처럼 분기 수가 크고 평가 함수를 만들기 어려운 문제에 강하다.\n- 알파고(2016): 정책망으로 후보 수를 좁히고 가치망과 롤아웃으로 국면을 평가해 MCTS와 결합. 알파제로는 롤아웃 없이 신경망과 PUCT 선택식으로 자기 대국 학습.\n- 빔 서치: 단계마다 상위 k개만 유지. 비완전·비최적이지만 메모리가 일정. 기계 번역·음성 인식·요약 디코딩에 쓰이고 길이 정규화가 필요하다.\n\n## 6. 실무 연결\n- 지도·내비게이션: A* + 랜드마크(ALT), Contraction Hierarchies. 게임 길찾기는 격자 A*·JPS.\n- 로봇·자율주행 경로 계획: Hybrid A*, 동적 재계획(D* Lite).\n- AI 에이전트·LLM: 추론 단계를 트리로 보고 MCTS·빔 서치로 후보를 탐색하는 방식이 연구되고 있다. 비용은 모델 호출 수에 비례하므로 빔 폭·롤아웃 수가 곧 예산이다.\n\n> 기술사 포인트: A* 답안은 \"허용성·일관성 정의 → 최적성 증명 요지 → h 지배와 확장 노드 수치\" 순으로 쓰고, 게임 트리는 알파-베타의 O(b^(d/2))와 이동 순서의 중요성, MCTS의 UCT 식을 함께 제시하면 탐색 전략 전반을 꿰뚫는 답안이 된다.",
 "sum": "A*는 f=g+h로 노드를 고르며, h가 허용적이면 트리 탐색에서, 일관적이면 그래프 탐색에서 최적해를 보장하고 h가 정확할수록 확장 노드가 준다. IDA*는 메모리를 O(d)로 줄이고, 게임 트리에서는 알파-베타가 최선 순서일 때 O(b^(d/2))로 미니맥스와 같은 값을 구하며, MCTS는 UCT로 탐험과 활용을 균형 있게 조절한다.",
 "essay": {
  "q": "휴리스틱 탐색에 대하여 가. A* 알고리즘의 평가 함수와 허용성·일관성에 따른 최적성 나. 8-퍼즐 문제의 휴리스틱 설계(잘못 놓인 타일 수, 맨해튼 거리)와 IDA* 다. 게임 트리 탐색에서 알파-베타 가지치기와 몬테카를로 트리 탐색(MCTS)을 비교하여 설명하시오.",
  "intro": "탐색 공간이 지수적으로 큰 경로·퍼즐·게임 문제에서는 목표까지의 추정 비용과 상대의 합리적 선택을 이용해 탐색량을 줄이는 휴리스틱 탐색이 필수다.",
  "body": [
   "f=g+h, h=0(다익스트라)·h=h* 극단, 허용성·일관성 정의와 최적성 증명, 가중 A*의 w·C* 보장",
   "완화 문제로 h1·h2 도출, 지배 관계와 확장 노드 비교(143,849 vs 21,198), IDA* 임계값 반복과 O(d) 메모리",
   "미니맥스·알파-베타 α·β 갱신, 최선 순서 b^⌈d/2⌉+b^⌊d/2⌋−1, 이동 순서·전치표",
   "MCTS 4단계·UCT 식, 알파고의 정책망·가치망 결합, 빔 서치와 LLM 디코딩, 비교표"
  ],
  "concl": "휴리스틱의 품질이 탐색 비용을 결정하므로, 완화 문제·학습된 가치 함수 등으로 정확하면서도 허용적인 추정치를 만드는 것이 탐색 시스템 설계의 핵심이다.",
  "kw": [
   "f=g+h",
   "허용성",
   "일관성",
   "맨해튼 거리",
   "IDA*",
   "알파-베타",
   "O(b^(d/2))",
   "MCTS",
   "UCT"
  ]
 },
 "rel": [
  "ap-sssp",
  "ap-apsp",
  "dt-branch-bound"
 ]
},
{
 "id": "dt-metaheuristic",
 "s": "dt",
 "area": "탐색 전략",
 "title": "메타휴리스틱: 담금질·유전·타부·군집",
 "kw": [
  "지역 최적",
  "언덕 오르기",
  "시뮬레이티드 어닐링",
  "유전 알고리즘",
  "타부 탐색",
  "개미·입자 군집",
  "탐험과 활용",
  "No Free Lunch"
 ],
 "cues": [
  [
   "메타휴리스틱(Metaheuristic)의 정의와 필요성, 일반 휴리스틱과의 차이는?",
   "특정 문제에 묶이지 않고 여러 최적화 문제에 적용할 수 있는 상위 수준의 탐색 전략으로, 지역 최적에서 벗어나는 장치(확률적 수용, 금기 목록, 개체군 등)를 가진다. 일반 휴리스틱은 문제 전용 규칙(예: 최근접 이웃 TSP)이다. NP-hard 문제의 대규모 인스턴스에서 최적해 증명 대신 제한 시간 내 좋은 해를 얻기 위해 쓰며, 최적성 보장은 없다."
  ],
  [
   "언덕 오르기(Hill Climbing)의 한계와 보완 방법은?",
   "현재 해의 이웃 중 더 나은 해로만 이동하므로 ① 지역 최적 ② 고원(평탄 구간) ③ 능선에서 멈춘다. 보완: 무작위 재시작, 확률적 언덕 오르기, 나쁜 이동도 확률적으로 받는 시뮬레이티드 어닐링, 금기 목록으로 되돌아가기를 막는 타부 탐색, 이웃 구조를 바꾸는 가변 이웃 탐색(VNS)이 있다."
  ],
  [
   "시뮬레이티드 어닐링의 수용 확률, 냉각 스케줄, 수렴 성질은?",
   "비용 증가 Δ > 0인 이웃을 확률 exp(−Δ/T)로 수용한다(메트로폴리스 기준). 온도 T가 높으면 탐험, 낮으면 언덕 오르기처럼 활용한다. 냉각은 기하 T_k = T₀·αᵏ(α ≈ 0.95~0.9999)가 흔하고, 로그 냉각 T_k = c/log(1+k)는 c가 충분히 크면 확률적으로 전역 최적에 수렴함이 증명됐지만(Hajek, 1988) 실용적으로 너무 느리다."
  ],
  [
   "유전 알고리즘의 구성 요소와 각 연산자의 역할은?",
   "① 표현(염색체: 비트열·순열·실수 벡터) ② 적합도 함수(제약은 벌점이나 수리로 처리) ③ 선택(룰렛·토너먼트·순위): 좋은 해를 부모로 ④ 교차(단일점·균등·순서 교차 OX): 좋은 부분 구조 결합 ⑤ 변이(비트 반전·교환): 다양성 유지 ⑥ 엘리트 보존: 최선 해 손실 방지. 선택 압력이 너무 크면 조기 수렴, 변이가 크면 무작위 탐색이 된다."
  ],
  [
   "타부 탐색의 핵심 구성(타부 리스트, 테뉴어, 열망 기준)은?",
   "매 반복 이웃 중 최선 해로 이동하되 나빠져도 이동하며, 최근 이동(또는 속성)을 테뉴어(tenure) 동안 금지하는 단기 기억인 타부 리스트로 순환을 막는다(Glover, 1986). 금기 이동이라도 지금까지의 최선 해를 갱신하면 허용하는 것이 열망 기준(aspiration)이다. 장기 기억으로 자주 방문한 영역을 피하는 다양화, 좋은 영역을 집중 탐색하는 집중화를 더한다."
  ],
  [
   "개미 군집 최적화(ACO)와 입자 군집 최적화(PSO)의 갱신 원리는?",
   "① ACO(Dorigo, 1992): 개미가 페로몬 τ와 휴리스틱 η(예: 1/거리)에 비례하는 확률로 경로를 만들고, 페로몬 증발(τ ← (1−ρ)τ) 후 좋은 경로에 Q/L만큼 더한다. TSP·라우팅 같은 조합 문제에 쓴다. ② PSO(Kennedy·Eberhart, 1995): 속도 v ← w·v + c₁r₁(개인 최적 − x) + c₂r₂(전역 최적 − x), 위치 x ← x + v. 연속 최적화에 쓰며 관성 w가 탐험·활용을 조절한다."
  ],
  [
   "No Free Lunch 정리가 메타휴리스틱 선택에 주는 시사점은?",
   "Wolpert·Macready(1997)는 모든 가능한 문제에 대해 평균하면 어떤 탐색 알고리즘도 무작위 탐색보다 낫지 않음을 보였다. 따라서 \"만능 최고 알고리즘\"은 없고, 문제 구조(이웃 구조, 연속·이산, 제약 형태)를 반영한 표현·이웃·연산자 설계가 성능을 결정한다. 실무에서는 정확해 솔버(MIP·CP)를 먼저 검토하고, 규모·시간 제약상 어려울 때 문제 특화 지역 탐색 + 메타휴리스틱을 쓴다."
  ]
 ],
 "notes": "## 1. 개념\n- 지역 탐색: 완성된 해에서 **이웃**(2-opt, 비트 반전, 교환)으로 옮겨 가며 개선. 언덕 오르기는 지역 최적(모든 이웃보다 좋지만 전역 최적은 아닌 해)에서 멈춘다.\n- **메타휴리스틱**: 지역 최적을 벗어나는 상위 전략(확률적 수용·기억·개체군). 최적성 보장 없이 대규모 NP-hard 문제에서 제한 시간 내 좋은 해를 얻는다.\n\n## 2. 분류와 비교\n| 기법 | 해 방식 | 지역 최적 탈출 장치 | 핵심 파라미터 |\n|---|---|---|---|\n| 언덕 오르기 | 단일 해 | 없음(재시작) | 이웃 구조 |\n| 시뮬레이티드 어닐링 | 단일 해 | exp(−Δ/T) 확률 수용 | T₀, 냉각률 α |\n| 타부 탐색 | 단일 해 | 금기 목록 + 최선 이웃 강제 이동 | 테뉴어, 열망 기준 |\n| 유전 알고리즘 | 개체군 | 교차·변이로 다양성 | 개체 수, 교차·변이율 |\n| 개미 군집(ACO) | 개체군 | 페로몬 증발 | ρ, α·β |\n| 입자 군집(PSO) | 개체군 | 개인·전역 최적 끌림 | w, c₁, c₂ |\n\n## 3. 시뮬레이티드 어닐링(SA)\n- Kirkpatrick 등(1983). 비용 증가 Δ를 확률 exp(−Δ/T)로 수용(메트로폴리스 기준). 고온 = 탐험, 저온 = 활용.\n- 로그 냉각은 전역 최적 수렴이 증명됐지만(Hajek, 1988) 너무 느려 실무는 기하 냉각을 쓴다.\n~~~python\nimport math, random\n\nrandom.seed(10)\nN = 40\nP = [(random.random(), random.random()) for _ in range(N)]\nd = [[math.dist(a, b) for b in P] for a in P]\nlength = lambda t: sum(d[t[i - 1]][t[i]] for i in range(N))\n\ndef search(T0, steps=60000, seed=0):\n    rnd = random.Random(seed)\n    t = list(range(N)); rnd.shuffle(t)\n    cur = length(t); best = cur\n    for k in range(steps):\n        i, j = sorted(rnd.sample(range(1, N), 2))\n        a, b, c, e = t[i - 1], t[i], t[j], t[(j + 1) % N]\n        delta = d[a][c] + d[b][e] - d[a][b] - d[c][e]       # 2-opt: t[i..j] 뒤집기, O(1) 증분 평가\n        T = T0 * (0.9998 ** k)                              # 기하 냉각 T_k = T0·αᵏ\n        if delta < 0 or (T > 1e-9 and rnd.random() < math.exp(-delta / T)):  # 메트로폴리스 기준\n            t[i:j + 1] = reversed(t[i:j + 1]); cur += delta\n            best = min(best, cur)\n    assert abs(length(t) - cur) < 1e-9        # 증분 평가 검증\n    return round(best, 3)\n\nhc = [search(0, seed=s) for s in range(5)]       # T0=0 → 개선만 수용 = 언덕 오르기\nsa = [search(0.5, seed=s) for s in range(5)]\nprint('언덕 오르기', hc, '평균', round(sum(hc) / 5, 3))\nprint('담금질     ', sa, '평균', round(sum(sa) / 5, 3))\n# 실행 결과\n# → 언덕 오르기 [6.07, 5.847, 6.247, 6.202, 5.924] 평균 6.058\n# → 담금질      [5.741, 5.724, 5.85, 5.825, 5.801] 평균 5.788\n~~~\n- 40개 도시, 평가 6만 회: 언덕 오르기 평균 6.058, SA 5.788(편차도 작음). 2-opt은 바뀌는 간선 두 개만 보는 O(1) 증분 평가가 핵심.\n\n## 4. 유전 알고리즘과 타부 탐색\n- GA(Holland, 1975): 선택 → 교차 → 변이 → 세대 교체(엘리트 보존). 타부 탐색(Glover, 1986): 최선 이웃으로 강제 이동 + 최근 이동 금지 + 열망 기준.\n~~~python\nimport random\n\nrandom.seed(8)\nn = 40\nw = [random.randint(10, 60) for _ in range(n)]\np = [wi + random.randint(-5, 15) for wi in w]\nW = sum(w) // 2\n\ndp = [0] * (W + 1)                               # 정답(DP, O(nW))\nfor pi, wi in zip(p, w):\n    for c in range(W, wi - 1, -1): dp[c] = max(dp[c], dp[c - wi] + pi)\nOPT = dp[W]\n\ndef fit(x):                                      # 용량 초과는 벌점(penalty)으로 처리\n    tw = sum(wi for wi, b in zip(w, x) if b); tp = sum(pi for pi, b in zip(p, x) if b)\n    return tp if tw <= W else tp - 10 * (tw - W)\n\ndef ga(pop=60, gens=200, pc=0.9, pm=1 / n):\n    P = [[random.random() < 0.5 for _ in range(n)] for _ in range(pop)]\n    best = max(P, key=fit)\n    for _ in range(gens):\n        def tour(): return max(random.sample(P, 3), key=fit)          # 토너먼트 선택(k=3)\n        Q = [best[:]]                                                 # 엘리트 보존\n        while len(Q) < pop:\n            a, b = tour(), tour()\n            if random.random() < pc:                                  # 단일점 교차\n                cut = random.randrange(1, n); a = a[:cut] + b[cut:]\n            Q.append([not g if random.random() < pm else g for g in a])  # 비트 변이\n        P = Q; best = max(P + [best], key=fit)\n    return fit(best)\n\ndef greedy():                                    # 가치/무게 비율 순 탐욕 → 초기해\n    x, tw = [False] * n, 0\n    for i in sorted(range(n), key=lambda i: -p[i] / w[i]):\n        if tw + w[i] <= W: x[i] = True; tw += w[i]\n    return x\n\ndef tabu(iters=300, tenure=7):\n    x = greedy(); tw = sum(wi for wi, b in zip(w, x) if b); tp = fit(x)\n    best, tu = tp, [0] * n                       # tu[k]: 항목 k가 금기에서 풀리는 반복 번호\n    for it in range(1, iters + 1):\n        ins = [i for i in range(n) if not x[i]]; outs = [j for j in range(n) if x[j]]\n        moves = [((i,), p[i], w[i]) for i in ins] + [((j,), -p[j], -w[j]) for j in outs]\n        moves += [((i, j), p[i] - p[j], w[i] - w[j]) for i in ins for j in outs]  # 교환 이웃\n        mv = max((m for m in moves if tw + m[2] <= W and\n                  (all(tu[k] < it for k in m[0]) or tp + m[1] > best)),  # 금기 or 열망 기준\n                 key=lambda m: m[1], default=None)\n        if mv is None: continue\n        for k in mv[0]: x[k] = not x[k]; tu[k] = it + tenure\n        tw += mv[2]; tp += mv[1]; best = max(best, tp)   # 나빠지는 이동도 수용\n    return best\n\nprint('DP 최적', OPT)\nprint('탐욕', fit(greedy()), 'GA', ga(), '타부', tabu())\n# 실행 결과\n# → DP 최적 887\n# → 탐욕 875 GA 887 타부 885\n~~~\n- 40개 항목 배낭: 탐욕 875 → 타부 885 → GA 887(DP 최적). 이번 실행의 결과일 뿐 보장은 없고, DP가 가능하면 정확 해법이 우선이다.\n\n## 5. 군집 지능: ACO·PSO\n- ACO: 전이 확률 ∝ τᵅ·ηᵝ, 증발 τ ← (1−ρ)τ 후 좋은 경로에 페로몬 추가.\n- PSO: v ← w·v + c₁r₁(pbest − x) + c₂r₂(gbest − x), x ← x + v. w=0.72, c₁=c₂=1.49가 대표값.\n~~~python\nimport math, random\n\ndef rastrigin(x):                     # 전역 최소 0, 지역 최소가 격자처럼 많음\n    return 10 * len(x) + sum(v * v - 10 * math.cos(2 * math.pi * v) for v in x)\n\ndef pso(f, dim=5, n=30, iters=300, w=0.72, c1=1.49, c2=1.49, seed=0):\n    rnd = random.Random(seed)\n    X = [[rnd.uniform(-5.12, 5.12) for _ in range(dim)] for _ in range(n)]\n    V = [[0.0] * dim for _ in range(n)]\n    pb = [x[:] for x in X]; pbf = [f(x) for x in X]\n    g = min(range(n), key=lambda i: pbf[i]); gb, gbf = pb[g][:], pbf[g]\n    for _ in range(iters):\n        for i in range(n):\n            for d in range(dim):      # 관성 + 개인 최적(인지) + 전역 최적(사회)\n                V[i][d] = (w * V[i][d] + c1 * rnd.random() * (pb[i][d] - X[i][d])\n                           + c2 * rnd.random() * (gb[d] - X[i][d]))\n                X[i][d] = max(-5.12, min(5.12, X[i][d] + V[i][d]))\n            fx = f(X[i])\n            if fx < pbf[i]:\n                pb[i], pbf[i] = X[i][:], fx\n                if fx < gbf: gb, gbf = X[i][:], fx\n    return gbf\n\ndef random_search(f, dim=5, evals=9030, seed=0):   # 같은 평가 수\n    rnd = random.Random(seed)\n    return min(f([rnd.uniform(-5.12, 5.12) for _ in range(dim)]) for _ in range(evals))\n\nprint('PSO   ', [round(pso(rastrigin, seed=s), 2) for s in range(4)])\nprint('무작위', [round(random_search(rastrigin, seed=s), 2) for s in range(4)])\n# 실행 결과\n# → PSO    [1.99, 1.99, 1.99, 0.99]\n# → 무작위 [20.18, 17.49, 17.14, 15.61]\n~~~\n- 라스트리긴 5차원: 무작위 15~20, PSO 1~2. PSO도 지역 최적에 갇혀 전역 최소 0에는 못 갔다.\n\n## 6. 탐험 vs 활용, 그리고 선택 기준\n- 탐험(고온, 큰 변이율, 긴 테뉴어) vs 활용(저온, 엘리트, 짧은 테뉴어). 균형이 무너지면 조기 수렴 또는 무작위 탐색이 된다.\n- No Free Lunch(Wolpert·Macready, 1997): 모든 문제 평균으론 우열이 없다 → 문제 맞춤 표현·이웃 설계가 관건.\n- 선택 순서: ① 정확 해법(DP·MIP·CP) ② 근사 보장 필요 시 근사 알고리즘 ③ 탐욕 초기해 + 지역 탐색 + 메타휴리스틱, 결과는 여러 시드의 분포로 보고.\n\n## 7. 실무 연결\n- OR-Tools VRP: 초기해 전략(PATH_CHEAPEST_ARC 등) 뒤 지역 탐색 메타휴리스틱으로 GUIDED_LOCAL_SEARCH·SIMULATED_ANNEALING·TABU_SEARCH를 고르며, 공식 문서는 VRP에 GLS가 대체로 가장 효율적이라고 안내한다.\n- Optuna NSGA-II·CMA-ES 샘플러, 반도체 배치, VM·컨테이너 빈 패킹.\n\n> 기술사 포인트: \"지역 최적 → 기법별 탈출 장치 비교표 → 탐험·활용 균형 → No Free Lunch·최적 보장 없음\"으로 구성하고 SA의 exp(−Δ/T), PSO 속도 갱신식을 수식으로 쓴다.",
 "sum": "메타휴리스틱은 지역 탐색이 지역 최적에 갇히는 문제를 확률적 수용(시뮬레이티드 어닐링), 금기 기억(타부 탐색), 개체군과 교차·변이(유전 알고리즘), 군집의 공유 정보(ACO·PSO)로 극복하는 범용 탐색 전략이다. 탐험과 활용의 균형이 성능을 좌우하며, 최적성 보장이 없고 No Free Lunch 정리에 따라 문제 구조에 맞춘 설계가 필요하다.",
 "essay": {
  "q": "메타휴리스틱(Metaheuristic)에 대하여 가. 지역 탐색과 지역 최적 문제 나. 시뮬레이티드 어닐링, 유전 알고리즘, 타부 탐색의 동작 원리와 비교 다. 탐험과 활용의 균형 관점에서 실무 적용 시 고려사항을 설명하시오.",
  "intro": "대규모 NP-hard 최적화 문제는 정확 해법으로 제한 시간 내 풀기 어려워, 지역 최적을 벗어나는 장치를 갖춘 메타휴리스틱으로 실용적인 고품질 해를 구한다.",
  "body": [
   "지역 탐색·이웃 구조(2-opt, 비트 반전), 언덕 오르기의 지역 최적·고원·능선 한계와 무작위 재시작",
   "SA: 메트로폴리스 기준 exp(−Δ/T), 냉각 스케줄(기하·로그, Hajek 수렴), TSP 실측(6.058 → 5.788)",
   "GA: 표현·적합도·토너먼트 선택·교차·변이·엘리트 / 타부: 최선 이웃 강제 이동·테뉴어·열망 기준, 비교표",
   "탐험·활용 균형, ACO·PSO 갱신식, No Free Lunch, 정확 해법 우선 검토·다중 시드 평가·OR-Tools·Optuna 활용"
  ],
  "concl": "메타휴리스틱은 최적성을 포기하는 대신 확장성과 범용성을 얻는 기법이므로, 정확 해법·근사 알고리즘과의 역할 분담을 먼저 정하고 문제 특화 이웃 설계와 통계적 평가로 품질을 관리해야 한다.",
  "kw": [
   "지역 최적",
   "언덕 오르기",
   "시뮬레이티드 어닐링",
   "냉각 스케줄",
   "유전 알고리즘",
   "타부 리스트",
   "열망 기준",
   "탐험과 활용",
   "No Free Lunch"
  ]
 },
 "rel": [
  "dt-heuristic-search",
  "dt-approx",
  "ap-np"
 ]
}
);
