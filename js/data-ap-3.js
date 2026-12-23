/* 알고리즘 코넬 노트 데이터 (ap3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ap-np",
 "s": "ap",
 "area": "계산 이론",
 "title": "P·NP·NP-완전",
 "kw": [
  "결정 문제",
  "클래스 P",
  "클래스 NP",
  "다항 시간 검증",
  "다항 시간 환원",
  "NP-완전",
  "쿡-레빈 정리",
  "co-NP"
 ],
 "cues": [
  [
   "결정 문제와 최적화 문제는 어떤 관계이며, 왜 복잡도 이론은 결정 문제로 정의하는가?",
   "최적화 문제(최소 TSP 비용)는 \"비용 ≤ k인 투어가 있는가?\"라는 결정 문제로 바꿀 수 있고, k에 대한 이진 탐색으로 결정 오라클을 다항 횟수 호출하면 최적값을 구한다. 답이 예/아니오인 결정 문제는 언어(문자열 집합) 소속 판정으로 형식화되어 환원·클래스 정의가 깔끔하다. 따라서 결정판이 어려우면 최적화판도 최소한 그만큼 어렵다."
  ],
  [
   "클래스 NP의 두 가지 동치 정의를 설명하라.",
   "① 검증자 정의: 예 인스턴스마다 다항 길이 인증서가 있고, 다항 시간 검증자가 (입력, 인증서)를 받아 정답을 확인할 수 있는 문제. ② 기계 정의: 비결정 튜링 기계(NTM)가 다항 시간에 받아들이는 언어. NTM의 \"추측\" 경로가 곧 인증서다. NP는 Non-deterministic Polynomial이지 Non-Polynomial이 아니다."
  ],
  [
   "NP-hard와 NP-complete의 정의 차이는? 예를 들어라.",
   "NP-hard: NP의 모든 문제가 다항 시간 환원(≤p)되는 문제로, NP에 속할 필요가 없다(정지 문제, 최적화판 TSP). NP-complete: NP-hard이면서 NP에도 속하는 문제(SAT, 3-SAT, 해밀턴 사이클, 부분집합 합). NP-complete 하나라도 다항 시간에 풀리면 P = NP가 된다."
  ],
  [
   "쿡-레빈 정리의 내용과 의의는?",
   "SAT는 NP-완전이다(Cook 1971, Levin 1973). 임의의 NP 문제를 판정하는 NTM의 다항 시간 계산표(시간×테이프 칸)를 다항 크기 CNF 식으로 부호화해, 식이 충족 가능 ⇔ 기계가 받아들임을 보인다. 최초의 NP-완전 문제를 직접 증명했기 때문에 이후 문제들은 SAT에서 환원만 하면 된다(카프 1972, 21개 문제)."
  ],
  [
   "P vs NP 문제의 현재 상태와 P = NP일 때의 파급은?",
   "P ⊆ NP는 자명하지만 P = NP 여부는 미해결이며 클레이 연구소 밀레니엄 문제(상금 100만 달러)다. P = NP이고 실용적 알고리즘이면 RSA·타원곡선 등 공개키 암호 대부분이 무너지고(소인수분해는 NP ∩ co-NP), 스케줄링·검증·정리 증명이 자동화된다. 학계 다수는 P ≠ NP라 믿지만 상대화·자연 증명·대수화 장벽 때문에 기존 기법으로는 증명이 어렵다고 알려져 있다."
  ],
  [
   "co-NP란 무엇이며 NP와 어떤 관계인가?",
   "여집합이 NP인 문제, 즉 \"아니오\" 답에 짧은 인증서가 있는 문제다(TAUTOLOGY, UNSAT). NP = co-NP인지도 미해결이며 P = NP이면 NP = co-NP가 된다. 소인수분해 결정판은 NP ∩ co-NP에 속해 NP-완전일 가능성이 낮다고 본다."
  ],
  [
   "실무에서 NP-hard 문제를 만났을 때의 전략을 나열하라.",
   "① 입력 제약 활용(트리·평면·작은 k → 다항/FPT) ② 지수 알고리즘 개선(DP Held-Karp O(n²2ⁿ), 분기 한정) ③ 근사 알고리즘(근사비 보장, FPTAS) ④ 휴리스틱·메타휴리스틱(최적 보장 없음) ⑤ SAT/ILP/CP 솔버에 모델링 위임 ⑥ 의사다항 DP(값이 작을 때). 쿠버네티스 bin packing 스코어링처럼 \"충분히 좋은 해\"를 빠르게 내는 것이 실무 기준이다."
  ]
 ],
 "notes": "## 1. 정의\n- 결정 문제(decision problem): 답이 예/아니오. 입력을 문자열로 부호화하면 \"언어 L에 속하는가\"로 형식화된다. 입력 크기는 부호화 비트 수다(값이 아님 → 의사다항 시간과 구분).\n- 클래스 P: 결정적 튜링 기계가 O(nᵏ) 시간에 푸는 결정 문제(정렬 판정, 최단경로, 2-SAT, 선형계획, 소수 판정 AKS 2002).\n- 클래스 NP: \"예\" 인스턴스에 다항 길이 인증서(certificate)가 있고, 다항 시간 검증자로 확인 가능한 문제. 동치로 비결정 튜링 기계(NTM)가 다항 시간에 받아들이는 언어.\n- 다항 시간 환원 A ≤p B: 다항 시간 함수 f로 x ∈ A ⇔ f(x) ∈ B. B를 풀면 A도 푼다 → B가 A 이상으로 어렵다.\n- NP-hard: 모든 NP 문제가 ≤p 되는 문제. NP-complete: NP-hard ∩ NP.\n\n## 2. 원리: 푸는 것과 검증하는 것의 비대칭\n| 구분 | 해 찾기(search) | 해 검증(verify) |\n|---|---|---|\n| 부분집합 합 | 2ⁿ개 부분집합 시도 | 고른 원소 합산 O(n) |\n| 3-SAT | 2ⁿ개 할당 시도 | 각 절 확인 O(m) |\n| 해밀턴 사이클 | (n−1)!/2개 순회 | 간선 존재 확인 O(n) |\n| 클래스 | 다항 알고리즘 미지 | NP의 정의 그 자체 |\n\n~~~python\nfrom itertools import combinations\nimport random\n\ndef verify(nums, target, cert):             # 다항 시간 검증자: O(|cert|)\n    return len(set(cert)) == len(cert) and sum(nums[i] for i in cert) == target\n\ndef brute(nums, target):                    # 탐색: 최악 2ⁿ개 부분집합\n    tried = 0\n    for r in range(len(nums) + 1):\n        for c in combinations(range(len(nums)), r):\n            tried += 1\n            if sum(nums[i] for i in c) == target:\n                return c, tried\n    return None, tried\n\nrandom.seed(7)\nfor n in (10, 14, 18):                      # 도달 불가 목표 → 전부 시도\n    nums = [random.randint(1, 10**6) for _ in range(n)]\n    print(n, brute(nums, 10**9)[1])         # → 10 1024 / 14 16384 / 18 262144\nnums = [3, 34, 4, 12, 5, 2]\ncert, tried = brute(nums, 9)\nprint(cert, tried, verify(nums, 9, cert), verify(nums, 9, (0, 1)))   # → (2, 4) 18 True False\n~~~\n\n### 결정 ⇔ 탐색: 자기 환원(self-reducibility)\n결정 오라클만 있어도 변수를 하나씩 고정하며 n+1번 호출로 해를 만든다. 그래서 \"NP-완전 결정 문제가 P이면 해 찾기도 P\"이다.\n\n~~~python\nfrom itertools import product\nimport random\n\ndef verify(cnf, a):                          # O(절 수) 검증\n    return all(any(a[abs(l)] == (l > 0) for l in c) for c in cnf)\n\ndef decide(cnf, n, fixed):                   # 결정 오라클(여기선 브루트포스 2ⁿ)\n    free = [v for v in range(1, n + 1) if v not in fixed]\n    for bits in product([False, True], repeat=len(free)):\n        a = dict(fixed); a.update(zip(free, bits))\n        if verify(cnf, a):\n            return True\n    return False\n\ndef search(cnf, n):                          # 오라클 n+1회 호출로 해 구성\n    if not decide(cnf, n, {}):\n        return None, 1\n    fixed, calls = {}, 1\n    for v in range(1, n + 1):\n        fixed[v] = True; calls += 1\n        if not decide(cnf, n, fixed):\n            fixed[v] = False                 # True가 불가하면 False는 반드시 가능\n    return fixed, calls\n\ncnf = [(1, 2, -3), (-1, 3, 4), (-2, -4, 3), (-1, -2, -3), (2, 3, 4)]\na, calls = search(cnf, 4)\nprint(a, calls, verify(cnf, a))   # → {1: True, 2: False, 3: True, 4: True} 5 True\n\nrandom.seed(1)\nfor _ in range(200):                         # 무작위 식에서 결정·탐색 일치 검증\n    f = [tuple(random.choice([1, -1]) * v for v in random.sample(range(1, 7), 3)) for _ in range(random.randint(5, 30))]\n    a, _ = search(f, 6)\n    assert (a is not None) == decide(f, 6, {}) and (a is None or verify(f, a))\nprint('ok')   # → ok\n~~~\n\n## 3. 쿡-레빈 정리와 클래스 관계\n- SAT는 NP-완전(Cook 1971, Levin 1973). NTM의 다항 시간 계산표(p(n)×p(n) 칸)를 \"칸마다 기호 하나, 시작 구성, 전이 규칙 준수, 수락 상태 도달\" 절로 부호화 → 식 크기 O(p(n)²) 다항.\n- 이후 새 문제 X가 NP-완전임을 보이려면 ① X ∈ NP(검증자 제시) ② 알려진 NP-완전 문제 ≤p X 두 가지만 증명.\n- 포함 관계: P ⊆ NP ∩ co-NP, NP ∪ co-NP ⊆ PSPACE ⊆ EXPTIME. P ≠ EXPTIME은 증명됨(시간 계층 정리) → 중간 포함 중 적어도 하나는 진부분집합.\n- 라드너 정리: P ≠ NP이면 P도 NP-완전도 아닌 NP-중간 문제가 존재. 후보: 그래프 동형, 소인수분해.\n\n## 4. P vs NP의 의미와 증명 장벽\n| 시나리오 | 결과 |\n|---|---|\n| P = NP (실용적) | 공개키 암호 붕괴, 최적화·정리 증명 자동화 |\n| P = NP (n¹⁰⁰ 등) | 이론적 충격, 실무 영향 제한 |\n| P ≠ NP | 현재 실무 가정과 일치, 암호 안전성의 전제 강화 |\n- 상대화(Baker-Gill-Solovay 1975), 자연 증명(Razborov-Rudich), 대수화(Aaronson-Wigderson) 장벽: 대각선 논법·회로 하한 기법만으로는 해결 불가함이 알려짐.\n\n## 5. 실무 연결: NP-hard를 만났을 때\n- 쿠버네티스 스케줄러: 파드 배치는 다차원 bin packing(NP-hard) → 필터·스코어 휴리스틱으로 근사.\n- 패키지 의존성 해결(apt, conda, pip 백트래킹 리졸버)은 NP-완전 → SAT 솔버(libsolv 등) 사용.\n- 레지스터 할당(그래프 색칠), 회로 검증(SAT/SMT), 클라우드 비용 최적화(ILP).\n- 전략 우선순위: 문제 축소·특수 구조 → 솔버 위임 → 근사 → 휴리스틱. NP-hard는 \"작은 입력도 못 푼다\"가 아니라 \"최악 입력에서 다항 보장이 없다\"는 뜻이다.\n\n> 기술사 포인트: \"NP = 다항 시간에 못 푸는 문제\"는 감점 답이다. 검증자 정의 → 환원 → NP-hard/완전 정의 → 쿡-레빈 → 포함 관계도 → 실무 대응 전략 순으로 쓰고, 검증 O(n) vs 탐색 2ⁿ 비교표를 넣어라.",
 "sum": "NP는 \"예\" 답의 인증서를 다항 시간에 검증할 수 있는 결정 문제의 클래스이고, NP-완전은 NP에 속하면서 모든 NP 문제가 다항 환원되는 가장 어려운 문제들이다. 쿡-레빈 정리로 SAT가 최초의 NP-완전 문제가 되었으며, P vs NP는 미해결이다. 실무에서는 특수 구조·솔버·근사·휴리스틱으로 대응한다.",
 "essay": {
  "q": "P, NP, NP-완전에 대하여 가. 클래스 P와 NP의 정의(검증자·비결정 튜링 기계) 나. 다항 시간 환원과 NP-hard·NP-complete의 관계, 쿡-레빈 정리 다. P vs NP 문제의 의미와 실무에서 NP-hard 문제에 대한 대응 전략",
  "intro": "알고리즘의 효율성 한계를 문제 단위로 분류하는 계산 복잡도 이론의 핵심, \"푸는 것과 검증하는 것의 비대칭\".",
  "body": [
   "P(결정적 다항 시간)와 NP(다항 시간 검증 가능, NTM 다항 시간) 정의, 부분집합 합 검증 O(n) vs 탐색 2ⁿ 비교표",
   "다항 시간 환원 A ≤p B의 방향, NP-hard·NP-complete 정의, 쿡-레빈 정리(NTM 계산표의 CNF 부호화), 결정↔탐색 자기 환원",
   "포함 관계도(P ⊆ NP ∩ co-NP ⊆ PSPACE ⊆ EXPTIME), P vs NP 밀레니엄 문제와 암호학 파급, 증명 장벽",
   "대응 전략: 특수 구조·FPT, 지수 알고리즘(Held-Karp), 근사(FPTAS), 메타휴리스틱, SAT/ILP 솔버 — 쿠버네티스 스케줄링·패키지 의존성 사례"
  ],
  "concl": "NP-완전 판정은 \"포기\"가 아니라 전략 선택의 출발점이며, 문제 구조를 먼저 분석하고 솔버·근사로 서비스 수준 목표를 충족해야 한다.",
  "kw": [
   "결정 문제",
   "다항 시간 검증",
   "인증서",
   "비결정 튜링 기계",
   "다항 시간 환원",
   "NP-hard",
   "NP-complete",
   "쿡-레빈",
   "co-NP"
  ]
 },
 "rel": [
  "ap-np-reduction",
  "ap-computability",
  "dt-approx"
 ]
},
{
 "id": "ap-np-reduction",
 "s": "ap",
 "area": "계산 이론",
 "title": "NP-완전 문제와 환원 사례",
 "kw": [
  "환원 방향",
  "3-SAT",
  "독립 집합",
  "정점 덮개",
  "클리크",
  "해밀턴 사이클",
  "약 NP-완전",
  "강 NP-완전"
 ],
 "cues": [
  [
   "새 문제 X가 NP-완전임을 증명하는 절차와 환원 방향은?",
   "① X ∈ NP: 다항 길이 인증서와 다항 시간 검증자 제시. ② 알려진 NP-완전 문제 Y에서 X로 환원(Y ≤p X): 다항 시간 변환 f를 만들고 y가 예 ⇔ f(y)가 예를 양방향 증명. 방향을 거꾸로(X ≤p Y) 하면 X가 쉽다는 것만 보여 아무 의미가 없다."
  ],
  [
   "3-SAT에서 독립 집합으로의 환원을 설명하라.",
   "절 m개마다 리터럴 3개를 정점으로 하는 삼각형을 만들고, 서로 반대인 리터럴(x와 ¬x) 정점 사이에 간선을 추가한 뒤 k = m으로 묻는다. 충족 할당이 있으면 각 절에서 참 리터럴 하나씩 골라 크기 m 독립 집합이 되고, 역으로 크기 m 독립 집합은 절마다 하나씩, 모순 없는 리터럴을 골라 할당이 된다. 정점 3m개, 간선 O(m²)로 다항 시간 변환이다."
  ],
  [
   "독립 집합·정점 덮개·클리크는 서로 어떻게 환원되는가?",
   "S가 독립 집합 ⇔ V−S가 정점 덮개(모든 간선의 한 끝이 V−S에 있음) → 크기 k 독립 집합 ⇔ 크기 n−k 정점 덮개. S가 G의 독립 집합 ⇔ S가 여 그래프 Ḡ의 클리크. 세 변환 모두 O(n²)라 셋은 서로 다항 동치다."
  ],
  [
   "해밀턴 사이클에서 TSP로의 환원은?",
   "같은 정점의 완전 그래프에서 원래 간선은 가중치 1, 없는 간선은 2로 두고 \"비용 ≤ n인 투어가 있는가?\"를 묻는다. 해밀턴 사이클이 있으면 비용 n 투어, 비용 n 투어는 가중치 1 간선만 쓰므로 해밀턴 사이클이다. 가중치가 삼각 부등식을 만족하므로 메트릭 TSP도 NP-hard임을 보인다."
  ],
  [
   "약 NP-완전과 강 NP-완전의 차이는?",
   "약 NP-완전(weakly): 수치 값이 작으면(단항 부호화) 다항 시간인 의사다항 알고리즘이 있는 문제(부분집합 합·0/1 배낭 O(nW), 분할). 강 NP-완전(strongly): 수를 단항으로 써도 NP-완전인 문제(3-분할, bin packing, TSP, 3-SAT). 강 NP-완전 문제는 P ≠ NP이면 의사다항 알고리즘도 FPTAS도 없다."
  ],
  [
   "카프의 21개 문제 중 대표 문제와 환원 계보를 나열하라.",
   "Karp(1972)는 SAT에서 출발해 21개 문제의 NP-완전성을 보였다. 계보 예: SAT → 3-SAT → 클리크 → 정점 덮개 → 집합 덮개, 정점 덮개 → 해밀턴 사이클 → (TSP), 3-SAT → 3-색칠, 3-SAT → 정확 덮개 → 부분집합 합(배낭) → 분할. 정수 계획(0-1 ILP)도 포함된다."
  ]
 ],
 "notes": "## 1. 개념: 환원은 \"난이도의 화살표\"\n- Y ≤p X: Y의 인스턴스를 X의 인스턴스로 다항 시간에 바꾸며 답을 보존. \"X를 풀 수 있으면 Y도 풀린다\" → X ≥ Y.\n- NP-완전 증명: ① X ∈ NP ② 알려진 NP-완전 Y ≤p X. 양방향(예 ⇔ 예) 증명 필수, 변환 크기·시간이 다항임을 명시.\n- 환원 기법 3가지: 제한(restriction, X의 특수 경우가 Y), 국소 치환(local replacement, 절 → 삼각형), 부품 설계(gadget, 변수·절 가젯).\n\n## 2. 대표 환원 계보\n| 출발 → 도착 | 핵심 아이디어 | 크기 |\n|---|---|---|\n| SAT → 3-SAT | 긴 절을 새 변수로 사슬 분할, 짧은 절은 복제 | O(전체 리터럴 수) |\n| 3-SAT → 독립 집합 | 절 = 삼각형, x–¬x 간선, k = m | 정점 3m |\n| 독립 집합 ↔ 정점 덮개 | S ⇔ V−S, k ↔ n−k | O(n) |\n| 독립 집합 ↔ 클리크 | 여 그래프 | O(n²) |\n| 3-SAT → 3-색칠 | 참·거짓·기준 삼각형 + 절 OR 가젯 | O(n+m) |\n| 해밀턴 사이클 → TSP | 간선 1, 비간선 2, 예산 n | O(n²) |\n| 3-SAT → 부분집합 합 | 변수·절을 자릿수로 둔 10진수 | O((n+m)²) 자리 |\n\n## 3. 실행 예: 3-SAT → 독립 집합, 작은 인스턴스로 양방향 검증\n\n~~~python\nfrom itertools import product, combinations\nimport random\n\ndef sat3_to_is(cnf):                       # 정점 = (절 번호, 리터럴)\n    V = [(j, l) for j, c in enumerate(cnf) for l in c]\n    E = {(a, b) for a, b in combinations(V, 2) if a[0] == b[0] or a[1] == -b[1]}\n    return V, E, len(cnf)                  # 크기 k = m인 독립 집합이 있는가?\n\ndef find_is(V, E, k):                      # 포함/제외 분기 + 남은 정점 수로 가지치기\n    adj = {v: set() for v in V}\n    for a, b in E:\n        adj[a].add(b); adj[b].add(a)\n    def go(cand, chosen):\n        if len(chosen) >= k: return chosen\n        if len(chosen) + len(cand) < k: return None\n        v = cand[0]\n        return go([u for u in cand[1:] if u not in adj[v]], chosen + [v]) or go(cand[1:], chosen)\n    return go(V, [])\n\ndef satisfiable(cnf, n):\n    return any(all(any(b[abs(l) - 1] == (l > 0) for l in c) for c in cnf) for b in product([False, True], repeat=n))\n\ndef is_to_assign(S, n):                    # 역방향: 독립 집합 → 할당(x–¬x 간선 덕에 모순 없음)\n    a = [False] * n\n    for _, l in S: a[abs(l) - 1] = l > 0\n    return a\n\ncnf = [(1, 2, -3), (-1, -2, 3), (1, -2, 3)]\nV, E, k = sat3_to_is(cnf)\nS = find_is(V, E, k)\nprint(len(V), len(E), S, is_to_assign(S, 3))   # → 9 15 [(0, 1), (1, -2), (2, 1)] [True, False, False]\n\nrandom.seed(3)\ncnt = [0, 0]\nfor _ in range(300):\n    n, m = random.choice([3, 4]), random.randint(3, 14)\n    f = [tuple(random.choice([1, -1]) * v for v in random.sample(range(1, n + 1), 3)) for _ in range(m)]\n    S = find_is(*sat3_to_is(f))\n    assert (S is not None) == satisfiable(f, n)\n    if S:\n        a = is_to_assign(S, n)\n        assert all(any(a[abs(l) - 1] == (l > 0) for l in c) for c in f)\n    cnt[S is None] += 1\nprint('충족', cnt[0], '불충족', cnt[1])   # → 충족 291 불충족 9\n~~~\n\n## 4. 실행 예: 독립 집합·정점 덮개·클리크, 해밀턴 → TSP\n\n~~~python\nfrom itertools import combinations, permutations\nimport random\n\ndef max_is(n, E):\n    for r in range(n, -1, -1):\n        for S in combinations(range(n), r):\n            if all((a, b) not in E for a, b in combinations(S, 2)): return set(S)\ndef min_vc(n, E):\n    for r in range(n + 1):\n        for C in combinations(range(n), r):\n            if all(a in C or b in C for a, b in E): return set(C)\ndef max_clique(n, E):\n    return max_is(n, set(combinations(range(n), 2)) - E)     # 여 그래프의 독립 집합\n\ndef tours(n):\n    return ((0,) + p for p in permutations(range(1, n)))\ndef has_ham(n, E):\n    return any(all(tuple(sorted((t[i], t[(i + 1) % n]))) in E for i in range(n)) for t in tours(n))\ndef tsp_opt(n, E):                         # 간선 1, 비간선 2\n    w = lambda a, b: 1 if tuple(sorted((a, b))) in E else 2\n    return min(sum(w(t[i], t[(i + 1) % n]) for i in range(n)) for t in tours(n))\n\nrandom.seed(5)\nfor _ in range(100):\n    n = random.randint(3, 8)\n    E = {e for e in combinations(range(n), 2) if random.random() < 0.45}\n    I = max_is(n, E)\n    assert len(I) + len(min_vc(n, E)) == n                 # α(G) + τ(G) = n\n    assert all(a not in I or b not in I for a, b in E)     # V−I는 덮개\n    comp = set(combinations(range(n), 2)) - E\n    assert len(max_clique(n, comp)) == len(I)              # ω(Ḡ) = α(G)\n    if n <= 7:\n        assert (tsp_opt(n, E) <= n) == has_ham(n, E)\nprint('ok')   # → ok\n~~~\n\n## 5. 약 NP-완전 vs 강 NP-완전\n부분집합 합은 O(nT) DP가 있지만 T는 값이므로 입력 비트 길이 b에 대해 O(n·2ᵇ) — 의사다항(pseudo-polynomial)이다.\n\n~~~python\nfrom itertools import combinations\nimport random\n\ndef subset_sum_dp(nums, T):                # 비트셋 DP, 논리적 표 크기 n(T+1)\n    reach = 1\n    for x in nums:\n        reach |= reach << x\n    return bool(reach >> T & 1), len(nums) * (T + 1)\n\nrandom.seed(11)\nfor _ in range(300):\n    nums = [random.randint(1, 40) for _ in range(random.randint(1, 10))]\n    T = random.randint(0, 150)\n    assert subset_sum_dp(nums, T)[0] == any(sum(c) == T for r in range(len(nums) + 1) for c in combinations(nums, r))\n\nnums = [3, 34, 4, 12, 5, 2]\nfor bits in (6, 12, 24):                   # n은 그대로, 수의 비트 길이만 증가\n    s = 2 ** (bits - 6)\n    print(bits, subset_sum_dp([x * s for x in nums], 9 * s))\n# → 6 (True, 60) / 12 (True, 3462) / 24 (True, 14155782)\n~~~\n- 비트 길이를 6 → 24로 4배 늘리면 표 크기는 약 23만 배 — 값 기준 다항, 길이 기준 지수.\n\n| 구분 | 약 NP-완전 | 강 NP-완전 |\n|---|---|---|\n| 예 | 부분집합 합, 0/1 배낭, 분할 | 3-분할, bin packing, TSP, 3-SAT, 클리크 |\n| 의사다항 알고리즘 | 있음(O(nW)) | 없음(P ≠ NP 가정) |\n| 근사 | FPTAS 가능 | FPTAS 불가 |\n\n## 6. 실무 연결·최신 동향\n- SAT 솔버(CDCL: 충돌 학습·비순차 역추적·VSIDS)는 수백만 변수 산업 인스턴스를 푼다 → 하드웨어 검증, 패키지 의존성(libsolv), 암호 분석.\n- ILP 솔버(Gurobi, CPLEX, HiGHS)는 LP 완화 + 분기 한정 + 절단 평면. 클라우드 용량 계획·인력 배치.\n- 실무 패턴: 문제를 SAT/SMT/ILP로 \"환원\"해 솔버에 맡기는 것이 직접 알고리즘을 짜는 것보다 낫다 — 이론의 환원을 반대로 쓰는 셈.\n- 주의: NP-완전성은 최악 보장 이야기. 무작위 3-SAT는 절/변수 비율 약 4.27 근처에서 가장 어렵고, 그 외 구간은 대체로 쉽다.\n\n> 기술사 포인트: 환원 문제는 ① 방향(알려진 NP-완전 → 새 문제) ② 변환 구성도(가젯 그림) ③ 예 ⇔ 예 양방향 증명 ④ 변환이 다항임을 반드시 쓴다. 약·강 NP-완전 구분은 배낭 DP가 \"다항이 아닌 이유\"를 묻는 단골 포인트다.",
 "sum": "NP-완전 증명은 X ∈ NP와 알려진 NP-완전 문제에서 X로의 다항 환원 두 가지로 이루어지며, 환원은 예 ⇔ 예를 양방향으로 보존해야 한다. SAT → 3-SAT → 독립 집합 ↔ 정점 덮개 ↔ 클리크, 해밀턴 사이클 → TSP, 3-SAT → 부분집합 합이 대표 계보다. 부분집합 합·배낭은 의사다항 DP가 있는 약 NP-완전, bin packing·TSP는 강 NP-완전이다.",
 "essay": {
  "q": "NP-완전 문제의 환원에 대하여 가. NP-완전성 증명 절차와 환원의 방향 나. 3-SAT에서 독립 집합으로의 환원 과정과 정당성(작은 예 포함) 다. 약 NP-완전과 강 NP-완전의 구분과 0/1 배낭 DP가 다항 시간이 아닌 이유",
  "intro": "새 문제가 \"어렵다\"는 것을 증명하는 유일한 실무적 수단인 다항 시간 환원의 원리와 대표 계보.",
  "body": [
   "증명 절차: X ∈ NP(검증자), 알려진 NP-완전 Y ≤p X, 양방향 증명과 다항 크기, 역방향 환원의 오류",
   "3-SAT → 독립 집합: 절 삼각형 + x–¬x 간선 + k = m, 충족 할당 ⇔ 크기 m 독립 집합 증명, 예시 식의 그래프와 해 대응",
   "계보표: SAT → 3-SAT → 독립 집합 ↔ 정점 덮개 ↔ 클리크, 해밀턴 사이클 → TSP, 3-SAT → 부분집합 합, 카프의 21개 문제",
   "약 NP-완전(O(nW) 의사다항, 비트 길이 기준 지수, FPTAS 가능) vs 강 NP-완전(bin packing, 3-분할), SAT·ILP 솔버 실무"
  ],
  "concl": "환원은 난이도 증명 도구이자, 실무에서는 문제를 SAT·ILP로 바꿔 검증된 솔버에 맡기는 설계 기법이다.",
  "kw": [
   "다항 시간 환원",
   "환원 방향",
   "3-SAT",
   "독립 집합",
   "정점 덮개",
   "클리크",
   "해밀턴 사이클",
   "의사다항",
   "강 NP-완전"
  ]
 },
 "rel": [
  "ap-np",
  "dt-dp-classic",
  "dt-backtracking"
 ]
},
{
 "id": "ap-computability",
 "s": "ap",
 "area": "계산 이론",
 "title": "계산 가능성과 복잡도 클래스",
 "kw": [
  "튜링 기계",
  "처치-튜링 논제",
  "정지 문제",
  "대각선 논법",
  "라이스 정리",
  "PSPACE",
  "BPP",
  "BQP"
 ],
 "cues": [
  [
   "튜링 기계의 구성 요소와 처치-튜링 논제를 설명하라.",
   "튜링 기계는 무한 테이프, 읽기/쓰기 헤드, 유한 상태 집합, 전이 함수 δ(상태, 기호) → (쓸 기호, 이동 L/R, 다음 상태)로 구성된다. 처치-튜링 논제는 \"직관적으로 계산 가능한 함수 = 튜링 기계로 계산 가능한 함수\"라는 주장으로, 람다 계산·재귀 함수·현대 프로그래밍 언어가 모두 동등함이 근거다. 수학적 정리가 아니라 논제(thesis)다."
  ],
  [
   "정지 문제가 결정 불가능함을 대각선 논법으로 증명하라.",
   "모든 (P, x)에 대해 멈춤 여부를 답하는 H가 있다고 가정한다. D(P) = \"H(P, P)가 멈춘다고 하면 무한 루프, 아니면 멈춤\"을 만들고 D(D)를 생각한다. D(D)가 멈추면 H(D, D)=멈춤이므로 D는 루프해야 하고, 멈추지 않으면 H가 루프라고 했으므로 D는 멈춘다 — 모순이므로 H는 존재하지 않는다(Turing 1936). 정지 문제는 인식 가능(RE)하지만 결정 불가능하다."
  ],
  [
   "라이스 정리는 무엇이며 정적 분석에 어떤 시사점을 주는가?",
   "프로그램이 계산하는 함수(동작)에 관한 자명하지 않은 모든 성질은 결정 불가능하다(Rice 1953). \"이 프로그램이 널 역참조를 하는가\", \"이 함수가 항상 0을 반환하는가\" 등을 완벽히(건전+완전) 판정하는 분석기는 없다. 따라서 정적 분석·린터·타입 검사기는 위양성(건전, 과대 근사) 또는 위음성(완전, 과소 근사)을 감수하는 설계를 택한다."
  ],
  [
   "결정 가능·인식 가능(RE)·co-RE의 차이와 예는?",
   "결정 가능: 모든 입력에서 멈추며 예/아니오를 답한다(정규 언어 소속, 다항 시간 문제). 인식 가능(RE): 예 입력에서는 멈춰 수락하지만 아니오 입력에서는 영원히 돌 수 있다(정지 문제: 돌려보면 됨). co-RE: 여집합이 RE(비정지 문제). 결정 가능 = RE ∩ co-RE."
  ],
  [
   "주요 복잡도 클래스의 포함 관계와 증명된 분리를 쓰라.",
   "P ⊆ NP ⊆ PSPACE = NPSPACE ⊆ EXPTIME, P ⊆ BPP ⊆ PSPACE, P ⊆ BQP ⊆ PSPACE. 증명된 분리는 시간 계층 정리에 의한 P ≠ EXPTIME, 공간 계층 정리에 의한 L ≠ PSPACE 정도이며, P vs NP, P vs PSPACE, BPP vs NP 등은 미해결이다. PSPACE = NPSPACE는 사비치 정리(NSPACE(s) ⊆ SPACE(s²))에서 나온다."
  ],
  [
   "BPP·RP와 BQP를 설명하고 양자 컴퓨터가 NP-완전을 푸는지 답하라.",
   "RP: 예 입력에서 확률 ≥ 1/2로 수락, 아니오 입력에서는 절대 수락하지 않는 단측 오류 다항 시간 확률 알고리즘. BPP: 양측 오류 ≤ 1/3(반복으로 지수적으로 감소)이며 P = BPP라는 추측이 유력하다. BQP: 양자 다항 시간, 오류 ≤ 1/3이며 쇼어 알고리즘으로 소인수분해가 들어간다. NP-완전 문제가 BQP에 속한다는 증거는 없고, 그로버 탐색은 2ⁿ을 2^(n/2)로 줄일 뿐이다."
  ]
 ],
 "notes": "## 1. 튜링 기계와 처치-튜링 논제\n- 튜링 기계(TM) = (상태 집합 Q, 테이프 기호 Γ, 전이 δ: Q×Γ → Γ×{L,R}×Q, 시작·수락·거부 상태). 무한 테이프가 \"메모리 제한 없음\"을 모델링.\n- 처치-튜링 논제: 효과적으로 계산 가능 ⇔ TM 계산 가능. 다중 테이프·비결정 TM·RAM·람다 계산 모두 계산 능력 동등(시간은 다항 차이).\n- 확장 처치-튜링 논제(\"합리적 모델은 서로 다항 시간 시뮬레이션\")는 양자 컴퓨터(BQP)가 도전하는 지점이다.\n\n~~~python\nfrom collections import defaultdict\n\ndef run_tm(delta, max_steps=10**6):          # 2-기호 TM, 빈 테이프에서 시작\n    tape, pos, state, steps = defaultdict(int), 0, 'A', 0\n    while state != 'H' and steps < max_steps:\n        write, move, nxt = delta[state, tape[pos]]\n        tape[pos] = write\n        pos += 1 if move == 'R' else -1\n        state, steps = nxt, steps + 1\n    return steps, sum(tape.values()), state == 'H'   # (단계 수, 1의 개수, 정지 여부)\n\nBB2 = {('A',0):(1,'R','B'), ('A',1):(1,'L','B'), ('B',0):(1,'L','A'), ('B',1):(1,'R','H')}\nS3 = {('A',0):(1,'R','B'), ('A',1):(1,'R','H'), ('B',0):(1,'L','B'), ('B',1):(0,'R','C'),\n      ('C',0):(1,'L','C'), ('C',1):(1,'L','A')}\nBB4 = {('A',0):(1,'R','B'), ('A',1):(1,'L','B'), ('B',0):(1,'L','A'), ('B',1):(0,'L','C'),\n       ('C',0):(1,'R','H'), ('C',1):(1,'L','D'), ('D',0):(1,'R','D'), ('D',1):(0,'R','A')}\nLOOP = {('A',0):(1,'R','A'), ('A',1):(1,'R','A')}    # 영원히 오른쪽으로\nfor name, d in (('BB(2)', BB2), ('S(3)', S3), ('BB(4)', BB4), ('LOOP', LOOP)):\n    print(name, run_tm(d, 1000))\n# → BB(2) (6, 4, True) / S(3) (21, 5, True) / BB(4) (107, 13, True) / LOOP (1000, 1000, False)\n~~~\n- 바쁜 비버 함수 S(n)(n-상태 정지 TM의 최대 단계 수)는 계산 불가능 함수로, 어떤 계산 가능 함수보다 빨리 증가한다. S(2)=6, S(3)=21, S(4)=107은 위처럼 시뮬레이션으로 확인되고, S(5)=47,176,870은 bbchallenge 협업이 Coq로 증명했다(2024년 발표, 논문 arXiv 2509.12337).\n- LOOP처럼 예산 안에 멈추지 않는다고 해서 \"영원히 안 멈춘다\"고 결론낼 수 없다 → 정지 문제의 본질.\n\n## 2. 대각선 논법과 정지 문제\n칸토어 대각선: 어떤 목록 f₀, f₁, …이 주어져도 d(i) = 1 − fᵢ(i)는 목록에 없다. 프로그램은 가산 개, 함수 ℕ→{0,1}은 비가산 개 → 계산 불가능 함수가 존재한다.\n\n~~~python\nfs = [lambda x: 0, lambda x: x % 2, lambda x: 1, lambda x: int(x > 2), lambda x: int(x in (1, 3))]\nN = len(fs)\nfor i, f in enumerate(fs):\n    print(f'f{i}', *[f(j) for j in range(N)])\nd = lambda i: 1 - fs[i](i)                 # 대각선을 뒤집는다\nprint('d ', *[d(j) for j in range(N)])     # → d  1 0 0 0 1\nprint(all(d(i) != fs[i](i) for i in range(N)))   # → True (d는 모든 fᵢ와 i번째 칸에서 다름)\n~~~\n\n정지 판정기 H가 있다고 가정하고 D(x) = \"H(D, D)가 멈춤이면 무한 루프, 아니면 멈춤\"을 만들면, 어떤 H도 D에서 틀린다. 후보 판정기 3개로 확인:\n\n~~~python\nimport inspect\n\ndef run(prog, arg, budget=10_000):         # 프로그램 = 제너레이터, yield 한 번 = 한 단계\n    g = prog(arg)\n    for _ in range(budget):\n        try: next(g)\n        except StopIteration: return 'halt'\n    return 'running'                       # 예산 소진(D는 문자 그대로 while True이므로 안 멈춤)\n\ndef make_paradox(H):\n    def D(x):\n        if H(D, D):\n            while True:\n                yield\n        return\n        yield\n    return D\n\ncands = {'always_halt': lambda p, x: True,\n         'never_halt': lambda p, x: False,\n         'syntax_scan': lambda p, x: 'while True' not in inspect.getsource(p)}   # 정적 분석 흉내\nfor name, H in cands.items():\n    D = make_paradox(H)\n    claim = 'halt' if H(D, D) else 'loop'\n    print(name, claim, run(D, D))\n# → always_halt halt running / never_halt loop halt / syntax_scan loop halt  (셋 다 틀림)\n~~~\n\n## 3. 라이스 정리와 결정 가능성의 계층\n| 클래스 | 정의 | 예 |\n|---|---|---|\n| 결정 가능(R) | 항상 멈추며 판정 | 정규식 매칭, CFG 소속, 유한 상태 모델 검사 |\n| 인식 가능(RE) | 예이면 멈춤 | 정지 문제, 1차 논리 정리 증명 가능성 |\n| co-RE | 아니오이면 멈춤 | 비정지, 프로그램 동치성의 여 |\n| 둘 다 아님 | — | 전체성(모든 입력에서 멈춤), 프로그램 동치 |\n- 라이스 정리: 부분 함수의 자명하지 않은 의미적 성질은 결정 불가능. 증명은 정지 문제를 그 성질 판정으로 환원.\n- 시사점: 컴파일러 최적화(죽은 코드 제거, 별칭 분석)와 보안 정적 분석(SAST)은 근사 분석(추상 해석)이며 위양성/위음성 중 하나를 택한다. 바이러스 백신이 \"모든 악성코드 탐지\"를 보장할 수 없는 이유(Cohen 1987)도 같다.\n\n## 4. 복잡도 클래스 지도\n- 결정적: L ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME. 시간 계층 정리로 P ≠ EXPTIME, 공간 계층 정리로 L ≠ PSPACE.\n- 사비치 정리: NSPACE(s) ⊆ SPACE(s²) → PSPACE = NPSPACE. PSPACE-완전: TQBF, 일반화 체스·바둑(다항 수 제한 시) 등 2인 게임.\n- 확률: P ⊆ RP ⊆ NP, P ⊆ ZPP = RP ∩ co-RP ⊆ BPP ⊆ PSPACE. 탈무작위화 연구로 P = BPP가 유력.\n- 양자: BPP ⊆ BQP ⊆ PSPACE. 소인수분해 ∈ BQP(쇼어), NP ⊆ BQP 증거 없음.\n- 최신 동향: R. Williams(STOC 2025, arXiv 2502.17779)는 시간 t 다중 테이프 TM을 공간 O(√(t log t))로 시뮬레이션할 수 있음을 보여, Hopcroft-Paul-Valiant(1977)의 O(t/log t)를 크게 개선했다 → 시간보다 공간이 훨씬 강한 자원임을 정량화.\n\n## 5. 실무 연결\n- 정적 분석·린터(Semgrep, CodeQL), 타입 검사기: 라이스 정리 때문에 \"건전하지만 불완전\" 설계가 기본. 경보 피로 관리가 운영 과제.\n- 모델 검사(TLA+, SPIN)는 유한 상태로 제한해 결정 가능하게 만든다(상태 폭발은 PSPACE-완전성의 실체).\n- 타임아웃·워치독: 정지 판정이 불가능하므로 시스템은 \"예산 초과 = 실패\"로 다룬다 — 쿠버네티스 liveness probe, 쿼리 타임아웃.\n- 쿠버네티스 정책 언어도 같은 발상이다: CEL은 튜링 완전하지 않게 설계되고 API 서버가 비용 한도로 평가를 제한하며, OPA의 Rego는 재귀를 금지해 평가가 반드시 끝나도록 한다.\n\n> 기술사 포인트: 정지 문제 증명은 \"가정 → 역설 프로그램 D 구성 → D(D) 두 경우 모순\" 3단으로 쓰고, 라이스 정리를 정적 분석의 한계로, 클래스 포함 관계도를 그림으로 연결하라. 증명된 분리(P ≠ EXPTIME)와 미해결(P vs NP)을 구분해 쓰는 것이 핵심이다.",
 "sum": "튜링 기계는 계산의 표준 모델이고 처치-튜링 논제는 직관적 계산 가능성을 TM으로 정의한다. 정지 문제는 대각선 논법으로 결정 불가능하며, 라이스 정리는 프로그램 동작에 관한 모든 자명하지 않은 성질이 결정 불가능함을 보여 정적 분석이 근사일 수밖에 없는 근거가 된다. 복잡도 클래스는 P ⊆ NP ⊆ PSPACE ⊆ EXPTIME, BPP·BQP ⊆ PSPACE로 정리되며 P ≠ EXPTIME 외 대부분의 분리는 미해결이다.",
 "essay": {
  "q": "계산 가능성과 복잡도 클래스에 대하여 가. 튜링 기계와 처치-튜링 논제 나. 정지 문제의 결정 불가능성 증명(대각선 논법)과 라이스 정리 다. 주요 복잡도 클래스(P, NP, PSPACE, EXPTIME, BPP, BQP)의 포함 관계와 소프트웨어 정적 분석에 주는 시사점",
  "intro": "\"풀 수 있는가(계산 가능성)\"와 \"얼마나 효율적으로 풀 수 있는가(복잡도)\"라는 계산의 두 한계.",
  "body": [
   "튜링 기계 구성(테이프·헤드·상태·전이 함수), 처치-튜링 논제와 확장 논제, 바쁜 비버 함수(계산 불가능)",
   "대각선 논법: 정지 판정기 H 가정 → 역설 프로그램 D → D(D) 모순, 결정 가능·RE·co-RE 구분",
   "라이스 정리: 의미적 성질 판정 불가, 정적 분석·백신의 위양성/위음성 트레이드오프, 추상 해석",
   "클래스 포함도: L ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME, BPP·BQP, 사비치 정리, 계층 정리에 의한 분리와 미해결 문제"
  ],
  "concl": "계산의 한계를 아는 엔지니어는 완벽한 판정 대신 타임아웃·근사 분석·제한된 언어 설계로 시스템을 안전하게 만든다.",
  "kw": [
   "튜링 기계",
   "처치-튜링 논제",
   "정지 문제",
   "대각선 논법",
   "라이스 정리",
   "PSPACE",
   "BPP",
   "BQP",
   "결정 불가능"
  ]
 },
 "rel": [
  "ap-np",
  "ap-quantum",
  "fd-correctness"
 ]
}
);
