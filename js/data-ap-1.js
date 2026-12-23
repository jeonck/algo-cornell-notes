/* 알고리즘 코넬 노트 데이터 (ap1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ap-graph",
 "s": "ap",
 "area": "그래프 기초",
 "title": "그래프 표현과 DFS·BFS 분석",
 "kw": [
  "인접 행렬",
  "인접 리스트",
  "CSR",
  "발견·종료 시간",
  "DFS 간선 분류",
  "BFS 최단 간선 수",
  "이분 그래프",
  "O(V+E)"
 ],
 "cues": [
  [
   "인접 행렬·인접 리스트·CSR을 공간과 연산 비용으로 비교하고, 언제 무엇을 고르는가?",
   "① 인접 행렬: 공간 Θ(V²), 간선 존재 확인 O(1), 이웃 순회 O(V) → 밀집 그래프(E≈V²)·간선 질의 위주. ② 인접 리스트: 공간 Θ(V+E), 간선 확인 O(deg), 이웃 순회 O(deg) → 희소 그래프의 기본값. ③ CSR(Compressed Sparse Row): offsets(V+1)+targets(E) 두 연속 배열이라 캐시 친화적이고 메모리가 가장 작지만 간선 추가가 O(E)라 읽기 위주 대규모 정적 그래프(그래프 분석, GNN, GraphBLAS)에 쓴다."
  ],
  [
   "DFS·BFS가 Θ(V+E)인 이유를 설명하라. 인접 행렬이면 어떻게 달라지는가?",
   "각 정점은 방문 표시 덕분에 스택/큐에 한 번만 들어가므로 정점 처리 Θ(V), 각 정점의 인접 리스트를 정확히 한 번 훑으므로 ∑deg(v)=E(무방향은 2E)라 간선 처리 Θ(E)이다. 인접 행렬은 이웃을 찾으려면 행 전체 V칸을 봐야 하므로 Θ(V²)가 된다."
  ],
  [
   "DFS 간선 분류 네 가지와 판정 기준은? 무방향 그래프에서는?",
   "u→v를 볼 때 ① v가 미방문(WHITE)이면 트리 간선 ② v가 진행 중(GRAY, 조상)이면 역행 간선 → 사이클 존재 ③ v가 완료(BLACK)이고 d[u]<d[v]이면 순방향 간선(이미 끝난 자손) ④ v가 완료이고 d[v]<d[u]이면 교차 간선. 무방향 그래프에는 트리·역행 간선만 생긴다. 근거는 괄호 정리: 두 정점의 [d, f] 구간은 포함이거나 서로소다."
  ],
  [
   "BFS가 무가중 그래프에서 최단 간선 수를 주는 이유는? 가중치가 있으면?",
   "큐에 든 정점의 거리는 항상 비감소이며 최대 두 값(k, k+1)뿐이라는 층별 불변식 때문에, 정점이 처음 발견될 때 매긴 dist=부모+1이 최소이다. 가중치가 양수면 다익스트라, 0/1 가중치면 덱을 쓰는 0-1 BFS, 음수가 있으면 벨만-포드를 쓴다."
  ],
  [
   "이분 그래프 판정 방법과 그 정당성은?",
   "BFS나 DFS로 인접 정점에 반대 색을 칠하다가 같은 색끼리 인접한 간선을 만나면 이분이 아니다. 정리: 그래프가 이분 ⇔ 홀수 길이 사이클이 없다. BFS 층 번호의 홀짝이 곧 2색이고, 같은 층 간선이 있으면 홀수 사이클이 생긴다. 시간 O(V+E), 응용은 이분 매칭·두 그룹 충돌 배치."
  ],
  [
   "재귀 DFS의 실무상 문제와 대책은?",
   "깊이가 V까지 가능해 긴 경로형 그래프에서 스택 오버플로가 난다(CPython 기본 재귀 한도 1000 → RecursionError). 대책: ① 명시적 스택 반복 DFS(종료 시간이 필요하면 (정점, 이웃 반복자) 쌍을 스택에) ② 순서가 상관없으면 BFS ③ 재귀 한도 상향은 C 스택 한계로 프로세스가 죽을 수 있어 최후 수단."
  ]
 ],
 "notes": "## 1. 정의와 표현 방식\n- 그래프 G=(V, E): 정점 집합과 간선 집합. 방향/무방향, 가중/무가중, 단순/멀티그래프로 나눈다. 밀도는 E/V²로 판단한다.\n- 표현 선택이 곧 알고리즘 복잡도를 바꾼다: 같은 DFS가 리스트에선 Θ(V+E), 행렬에선 Θ(V²).\n\n| 구분 | 인접 행렬 | 인접 리스트 | CSR |\n|---|---|---|---|\n| 공간 | Θ(V²) | Θ(V+E) | V+1+E개 정수(최소) |\n| 간선 (u,v) 확인 | O(1) | O(deg u) | O(log deg u) (정렬 시) |\n| u의 이웃 순회 | O(V) | O(deg u) | O(deg u), 연속 메모리 |\n| 간선 추가 | O(1) | O(1) | O(E) 재구성 |\n| 적합 | 밀집, 플로이드-워셜 | 희소, 일반 탐색 | 대규모 정적 그래프 분석 |\n\n## 2. DFS: 발견·종료 시간과 간선 분류\n- 각 정점에 발견 시각 d[u]와 종료 시각 f[u]를 매긴다. **괄호 정리**: 임의의 u, v에 대해 구간 [d[u], f[u]]와 [d[v], f[v]]는 한쪽이 다른 쪽을 포함하거나(조상-자손) 서로소다.\n- **백색 경로 정리**: d[u] 시점에 u에서 v까지 미방문 정점만으로 된 경로가 있으면 v는 u의 자손이 된다. 위상 정렬·SCC 증명의 바탕.\n- 역행 간선이 하나라도 있으면 사이클이 있고, 그 역도 성립한다(방향 그래프 사이클 탐지 O(V+E)).\n\n~~~python\nadj = {0: [1, 3, 4], 1: [2], 2: [0, 3], 3: [4], 4: [1], 5: [4]}\nn = len(adj)\noffsets = [0]                                  # CSR 변환\nfor u in range(n):\n    offsets.append(offsets[-1] + len(adj[u]))\ntargets = [v for u in range(n) for v in adj[u]]\nprint(offsets, targets)  # → [0, 3, 4, 6, 7, 8, 9] [1, 3, 4, 2, 0, 3, 4, 1, 4]\n\ncolor, d, f, t, kind = ['W'] * n, [0] * n, [0] * n, 0, {}\ndef dfs(u):\n    global t\n    t += 1; d[u] = t; color[u] = 'G'\n    for v in adj[u]:\n        if color[v] == 'W':\n            kind[u, v] = '트리'; dfs(v)\n        elif color[v] == 'G':\n            kind[u, v] = '역행'                 # 조상 → 사이클\n        else:\n            kind[u, v] = '순방향' if d[u] < d[v] else '교차'\n    color[u] = 'B'; t += 1; f[u] = t\nfor s in range(n):\n    if color[s] == 'W':\n        dfs(s)\nprint([f'{u}:{d[u]}/{f[u]}' for u in range(n)])\n# → ['0:1/10', '1:2/9', '2:3/8', '3:4/7', '4:5/6', '5:11/12']\nprint({f'{u}{v}': k for (u, v), k in kind.items() if k != '트리'})\n# → {'20': '역행', '41': '역행', '03': '순방향', '04': '순방향', '54': '교차'}\n~~~\n\n## 3. BFS와 응용\n- **층별 불변식**: 큐 안 정점의 dist는 앞에서 뒤로 비감소이고 최대 두 값(k, k+1)만 섞인다. 귀납: k층 정점을 꺼내며 넣는 정점은 모두 k+1층. 그래서 처음 발견 시 dist가 최단 간선 수이고, 부모 포인터가 최단 경로 트리가 된다.\n- 응용: 이분 그래프 판정(층 홀짝 = 색), 연결 요소 개수, 최소 이동 횟수 퍼즐, 웹 크롤링, 소셜 그래프 n촌 탐색.\n\n~~~python\nfrom collections import deque\nimport random, sys\n\ndef bfs(adj, s):\n    dist = [-1] * len(adj); dist[s] = 0; q = deque([s])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if dist[v] < 0:\n                dist[v] = dist[u] + 1; q.append(v)\n    return dist\n\ndef bipartite(adj):                            # 2색 칠하기, 실패 시 None\n    side = [-1] * len(adj)\n    for s in range(len(adj)):\n        if side[s] >= 0: continue\n        side[s] = 0; q = deque([s])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if side[v] < 0: side[v] = side[u] ^ 1; q.append(v)\n                elif side[v] == side[u]: return None   # 홀수 사이클\n    return side\n\ndef build(n, es):\n    adj = [[] for _ in range(n)]\n    for u, v in es: adj[u].append(v); adj[v].append(u)\n    return adj\n\nc6, c5 = build(6, [(i, (i+1) % 6) for i in range(6)]), build(5, [(i, (i+1) % 5) for i in range(5)])\nprint(bfs(c6, 0), bipartite(c6), bipartite(c5))  # → [0, 1, 2, 3, 2, 1] [0, 1, 0, 1, 0, 1] None\n\nrandom.seed(7)                                 # BFS 거리 = 플로이드-워셜(가중치 1) 거리\nfor _ in range(200):\n    n = random.randint(1, 8); INF = float('inf')\n    es = [(u, v) for u in range(n) for v in range(u) if random.random() < 0.3]\n    D = [[0 if i == j else INF for j in range(n)] for i in range(n)]\n    for u, v in es: D[u][v] = D[v][u] = 1\n    for k in range(n):\n        for i in range(n):\n            for j in range(n): D[i][j] = min(D[i][j], D[i][k] + D[k][j])\n    adj = build(n, es)\n    assert all([x if x >= 0 else INF for x in bfs(adj, s)] == D[s] for s in range(n))\nprint('BFS 검증 통과')                          # → BFS 검증 통과\n\npath = build(100_000, [(i, i + 1) for i in range(99_999)])\ndef rdfs(u, seen):\n    seen.add(u)\n    for v in path[u]:\n        if v not in seen: rdfs(v, seen)\ntry:\n    rdfs(0, set())\nexcept RecursionError:\n    print('재귀 DFS 실패, 한도', sys.getrecursionlimit())  # → 재귀 DFS 실패, 한도 1000\nseen, st = {0}, [0]                            # 명시적 스택 반복 DFS\nwhile st:\n    for v in path[st.pop()]:\n        if v not in seen: seen.add(v); st.append(v)\nprint(len(seen))                               # → 100000\n~~~\n\n## 4. 복잡도와 정당성 요약\n- 시간: 정점마다 한 번 꺼내고(Θ(V)) 인접 리스트를 한 번 훑는다(∑deg = Θ(E)) → Θ(V+E). 공간: 방문 배열 Θ(V) + 스택/큐 최악 Θ(V).\n- DFS 스택 깊이는 최악 V(경로 그래프), BFS 큐 크기는 최악 V(별 그래프). 메모리 제약이 깊이 쪽이면 BFS, 폭 쪽이면 DFS.\n- 반복 심화 DFS(IDDFS)는 BFS의 최단성 + DFS의 O(깊이) 메모리를 얻고 시간은 상수배만 늘어난다(분기 b에서 약 b/(b−1)배).\n\n## 5. 실무 연결·최신 동향\n- 트레이싱 GC의 마킹 단계는 루트에서의 그래프 도달성 탐색이며, 삼색(흰·회·검) 마킹은 DFS 색 개념 그대로다(Go의 동시 삼색 마킹 GC).\n- 쿠버네티스 가비지 컬렉터는 ownerReferences로 이루어진 의존 그래프를 따라 계단식 삭제(cascading deletion)를 수행한다.\n- 네트워크 도달성·영향 범위 분석(이 스위치가 죽으면 어디까지 끊기나), 서비스 의존성 맵의 장애 전파 범위 = BFS 층.\n- 대규모 BFS는 방향 최적화 BFS(Beamer 2012: 프런티어가 커지면 top-down에서 bottom-up으로 전환)와 CSR + 비트맵 프런티어가 표준이며, GraphBLAS는 BFS를 희소 행렬-벡터 곱의 반복으로 표현한다.\n\n> 기술사 포인트: \"표현 선택 → 복잡도 차이(Θ(V+E) vs Θ(V²))\"를 표로 먼저 깔고, DFS는 발견/종료 시간과 간선 분류(역행 간선 = 사이클), BFS는 층별 불변식으로 최단성을 증명한다. 재귀 깊이 문제와 반복 DFS를 실무 견해로 덧붙이면 차별화된다.",
 "sum": "그래프는 밀도에 따라 인접 행렬(Θ(V²))·인접 리스트(Θ(V+E))·CSR(정적 대규모)로 표현하며, DFS·BFS는 리스트 표현에서 Θ(V+E)이다. DFS는 발견·종료 시간과 괄호 정리로 간선을 트리·역행·순방향·교차로 분류해 사이클·위상 정렬·SCC의 기반이 되고, BFS는 층별 불변식으로 무가중 최단 간선 수와 이분 판정을 제공한다.",
 "essay": {
  "q": "그래프 탐색에 대하여 가. 인접 행렬·인접 리스트·CSR 표현의 비교 나. DFS의 발견·종료 시간과 간선 분류(트리·역행·순방향·교차) 및 사이클 탐지 다. BFS가 무가중 그래프에서 최단 경로를 보장하는 이유와 이분 그래프 판정 라. 대규모 그래프에서의 구현 고려사항",
  "intro": "그래프 탐색은 위상 정렬·SCC·최단경로·흐름 등 모든 그래프 알고리즘의 기본 연산이며, 표현 방식에 따라 같은 알고리즘의 복잡도가 Θ(V+E)와 Θ(V²)로 달라진다.",
  "body": [
   "표현 비교표: 공간(Θ(V²)/Θ(V+E)/V+1+E), 간선 확인, 이웃 순회, 갱신 비용, 밀집·희소·정적 대규모별 선택",
   "DFS: 발견·종료 시간, 괄호 정리·백색 경로 정리, WHITE/GRAY/BLACK에 따른 4가지 간선 분류, 역행 간선 ⇔ 사이클",
   "BFS: 큐의 층별 불변식으로 최단 간선 수 증명, 홀짝 2색 칠하기로 이분 판정(홀수 사이클 없음 ⇔ 이분), Θ(V+E) 유도",
   "실무: 재귀 한도·스택 오버플로 → 반복 DFS, CSR·방향 최적화 BFS, GC 삼색 마킹, 장애 영향 범위 분석"
  ],
  "concl": "탐색 자체는 단순하지만 표현·메모리 접근 패턴·재귀 깊이가 실제 성능과 안정성을 좌우하므로, 그래프 규모와 질의 유형을 먼저 분석해 표현을 정하는 것이 설계의 출발점이다.",
  "kw": [
   "인접 리스트",
   "CSR",
   "Θ(V+E)",
   "발견·종료 시간",
   "괄호 정리",
   "역행 간선",
   "층별 불변식",
   "이분 그래프",
   "반복 DFS"
  ]
 },
 "rel": [
  "ap-topo-scc",
  "ap-sssp",
  "ap-graph-adv"
 ]
},
{
 "id": "ap-topo-scc",
 "s": "ap",
 "area": "그래프 기초",
 "title": "위상 정렬·강연결 요소·사이클 탐지",
 "kw": [
  "DAG",
  "칸 알고리즘",
  "DFS 종료 역순",
  "사이클 탐지",
  "타잔",
  "코사라주",
  "응축 그래프",
  "2-SAT"
 ],
 "cues": [
  [
   "위상 정렬의 정의, 존재 조건, 유일성 조건은?",
   "모든 간선 (u,v)에서 u가 v보다 앞서는 정점의 선형 순서이다. 사이클이 있으면 불가능하고, DAG이면 진입차수 0인 정점이 항상 있으므로 반드시 존재한다. 일반적으로 여러 개이며, 유일 ⇔ 순서상 연속한 모든 정점 쌍 사이에 간선이 있다(해밀턴 경로 존재, 칸 알고리즘에서 큐 크기가 항상 1)."
  ],
  [
   "칸(Kahn) 알고리즘의 동작, 복잡도, 사이클 탐지 방법은?",
   "진입차수 0인 정점을 큐에 넣고, 꺼낼 때마다 출력하며 나가는 간선을 지워 진입차수를 줄이고 0이 된 정점을 큐에 넣는다. Θ(V+E). 출력 개수가 V보다 적으면 남은 정점들이 사이클에 속하거나 사이클에 의존한다. 큐 대신 최소 힙을 쓰면 사전순 최소 위상 순서를 O(V log V + E)에 얻는다."
  ],
  [
   "DFS 종료 시각의 역순이 위상 순서가 되는 이유를 증명하라.",
   "DAG의 임의 간선 (u,v)를 u에서 볼 때 ① v가 WHITE면 v는 u의 자손이 되어 먼저 끝나므로 f[v]<f[u] ② v가 BLACK이면 이미 끝났으므로 f[v]<f[u] ③ v가 GRAY면 역행 간선 = 사이클이므로 DAG에선 불가능. 따라서 모든 간선에서 f[u]>f[v]이고 종료 역순으로 나열하면 위상 순서다."
  ],
  [
   "타잔과 코사라주 SCC 알고리즘을 비교하라.",
   "둘 다 Θ(V+E). 코사라주: 원 그래프 DFS로 종료 순서를 얻고, 전치 그래프를 종료 역순으로 DFS하면 한 번의 탐색 트리가 한 SCC; DFS 2회, 전치 그래프 메모리 필요, SCC가 위상 순서로 나온다. 타잔: DFS 1회, disc·low 값과 스택을 유지해 low[u]=disc[u]인 u에서 스택을 잘라 SCC를 내보내며 역위상 순서로 나온다. 실무에선 한 번 순회하는 타잔이 상수가 작고, 코사라주는 이해·증명이 쉽다."
  ],
  [
   "응축 그래프(condensation)란 무엇이며 어디에 쓰는가?",
   "각 SCC를 한 정점으로 줄이고 SCC 사이 간선만 남긴 그래프로 항상 DAG이다(사이클이 있다면 두 SCC가 합쳐져야 하므로 모순). 그 위에서 위상 정렬·DP로 도달성, 최장 경로, 최소 시작점 개수(진입차수 0인 SCC 수)를 구한다. 예: 순환 의존 모듈 묶음 식별, 2-SAT 해 구성."
  ],
  [
   "2-SAT을 SCC로 다항 시간에 푸는 원리는?",
   "절 (a∨b)를 함의 간선 ¬a→b, ¬b→a로 바꾼 함의 그래프(정점 2n)를 만든다. 어떤 x에 대해 x와 ¬x가 같은 SCC면 x⇒¬x⇒x라 불만족이다. 아니면 응축 DAG의 위상 순서에서 뒤쪽에 있는 리터럴을 참으로 놓으면 해가 된다. Θ(n+m). 절당 리터럴이 3개인 3-SAT는 NP-완전이라는 점과 대비된다."
  ]
 ],
 "notes": "## 1. 개념\n- **DAG**(Directed Acyclic Graph): 방향 사이클이 없는 방향 그래프. 작업 의존성, 빌드 순서, 선수 과목, 데이터 파이프라인의 기본 모델.\n- **위상 정렬**: 모든 간선 u→v에서 u가 앞서는 선형 순서. DAG ⇔ 위상 순서 존재.\n- **강연결 요소(SCC)**: 서로 도달 가능한 정점들의 극대 집합. 상호 도달성은 동치 관계라 정점이 SCC로 분할된다. SCC를 압축한 **응축 그래프**는 항상 DAG.\n\n| 알고리즘 | 방식 | 시간 | 출력 순서 | 비고 |\n|---|---|---|---|---|\n| 칸(Kahn) | 진입차수 0 큐 | Θ(V+E) | 위상 순서 | 사이클 시 남은 정점 확인, 병렬 단계 파악에 유리 |\n| DFS 종료 역순 | DFS 1회 | Θ(V+E) | 위상 순서 | GRAY 정점 재방문 = 사이클 |\n| 코사라주 | DFS 2회(G, Gᵀ) | Θ(V+E) | SCC 위상 순서 | 전치 그래프 메모리 |\n| 타잔 | DFS 1회 + low-link | Θ(V+E) | SCC 역위상 순서 | 스택 1개, 상수 작음 |\n\n## 2. 위상 정렬 두 가지 방법과 사이클 탐지\n- 칸: 큐의 각 시점 원소들은 서로 의존이 없으므로 \"같은 단계에 병렬 실행 가능한 작업\"이 된다(make -j, 워크플로 엔진의 병렬 스케줄링 원리).\n- DFS: 종료 시각 역순. 증명은 단서 질문 3 참조(간선마다 f[u]>f[v]).\n\n~~~python\nfrom collections import deque\ndeps = [('libc','zlib'), ('libc','openssl'), ('zlib','openssl'), ('openssl','curl'),\n        ('zlib','curl'), ('curl','git'), ('libc','pcre'), ('pcre','git')]\nadj = {}\nfor u, v in deps:\n    adj.setdefault(u, []).append(v); adj.setdefault(v, [])\n\ndef kahn(adj):\n    indeg = {u: 0 for u in adj}\n    for u in adj:\n        for v in adj[u]: indeg[v] += 1\n    q = deque(sorted(u for u in adj if indeg[u] == 0)); order, steps = [], []\n    while q:\n        steps.append(list(q)); u = q.popleft(); order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return (order if len(order) == len(adj) else None), steps   # 남은 정점 = 사이클\n\norder, steps = kahn(adj)\nprint(steps)  # → [['libc'], ['zlib', 'pcre'], ['pcre', 'openssl'], ['openssl'], ['curl'], ['git']]\nprint(order)  # → ['libc', 'zlib', 'pcre', 'openssl', 'curl', 'git']\n\ndef dfs_topo(adj):\n    state, out = {u: 0 for u in adj}, []       # 0 미방문, 1 진행 중(GRAY), 2 완료\n    def go(u):\n        state[u] = 1\n        for v in adj[u]:\n            if state[v] == 1: raise ValueError(f'사이클: {u}->{v}')\n            if state[v] == 0: go(v)\n        state[u] = 2; out.append(u)            # 종료 시각 순\n    for u in adj:\n        if state[u] == 0: go(u)\n    return out[::-1]\no2 = dfs_topo(adj); pos = {u: i for i, u in enumerate(o2)}\nassert all(pos[u] < pos[v] for u, v in deps)\nprint(o2)     # → ['libc', 'pcre', 'zlib', 'openssl', 'curl', 'git']\n\nadj['git'].append('libc')                      # 순환 의존 추가\nprint(kahn(adj)[0])                            # → None\ntry:\n    dfs_topo(adj)\nexcept ValueError as e:\n    print(e)                                   # → 사이클: git->libc\n~~~\n\n- 파이썬 표준 라이브러리 graphlib.TopologicalSorter(3.9+)는 칸 방식이며 get_ready()로 병렬 실행 가능한 노드 묶음을 주고, 사이클이면 CycleError를 낸다.\n\n## 3. SCC: 타잔과 코사라주\n- 타잔의 low[u]: u의 DFS 서브트리에서 트리 간선을 따라 내려간 뒤 \"아직 스택에 있는\" 정점으로 가는 간선 하나로 닿을 수 있는 최소 disc. low[u]=disc[u]이면 u가 SCC의 첫 정점(루트)이므로 스택에서 u까지 꺼낸다.\n- 코사라주의 핵심 보조정리: SCC C→C' 간선이 있으면 C의 최대 종료 시각 > C'의 최대 종료 시각. 그래서 종료 역순으로 전치 그래프를 돌면 다른 SCC로 새지 않는다.\n\n~~~python\nimport random, sys\nsys.setrecursionlimit(10_000)\ndef tarjan(n, adj):\n    idx, low, on, st, out, c = [-1]*n, [0]*n, [False]*n, [], [], [0]\n    def go(u):\n        idx[u] = low[u] = c[0]; c[0] += 1; st.append(u); on[u] = True\n        for v in adj[u]:\n            if idx[v] < 0: go(v); low[u] = min(low[u], low[v])\n            elif on[v]: low[u] = min(low[u], idx[v])\n        if low[u] == idx[u]:                   # SCC 루트\n            comp = []\n            while True:\n                w = st.pop(); on[w] = False; comp.append(w)\n                if w == u: break\n            out.append(sorted(comp))\n    for u in range(n):\n        if idx[u] < 0: go(u)\n    return out                                 # 역위상 순서\n\ndef kosaraju(n, adj):\n    seen, order = [False]*n, []\n    def d1(u):\n        seen[u] = True\n        for v in adj[u]:\n            if not seen[v]: d1(v)\n        order.append(u)\n    for u in range(n):\n        if not seen[u]: d1(u)\n    radj = [[] for _ in range(n)]\n    for u in range(n):\n        for v in adj[u]: radj[v].append(u)\n    comp, out = [-1]*n, []\n    def d2(u):\n        comp[u] = len(out) - 1; out[-1].append(u)\n        for v in radj[u]:\n            if comp[v] < 0: d2(v)\n    for u in reversed(order):\n        if comp[u] < 0: out.append([]); d2(u)\n    return [sorted(c) for c in out]            # 위상 순서\n\nn = 8\nE = [(0,1),(1,2),(2,0),(2,3),(3,4),(4,5),(5,3),(6,5),(6,7),(7,6)]\nadj = [[] for _ in range(n)]\nfor u, v in E: adj[u].append(v)\nprint(tarjan(n, adj), kosaraju(n, adj))  # → [[3, 4, 5], [0, 1, 2], [6, 7]] [[6, 7], [0, 1, 2], [3, 4, 5]]\ncid = {v: i for i, c in enumerate(kosaraju(n, adj)) for v in c}\nprint(sorted({(cid[u], cid[v]) for u, v in E if cid[u] != cid[v]}))  # → [(0, 2), (1, 2)]  응축 DAG\n\nrandom.seed(1)                                 # 상호 도달성 전수 계산과 비교\nfor _ in range(300):\n    n = random.randint(1, 7)\n    adj = [[v for v in range(n) if v != u and random.random() < 0.25] for u in range(n)]\n    R = [[i == j or j in adj[i] for j in range(n)] for i in range(n)]\n    for k in range(n):\n        for i in range(n):\n            for j in range(n): R[i][j] = R[i][j] or (R[i][k] and R[k][j])\n    brute = sorted({tuple(j for j in range(n) if R[i][j] and R[j][i]) for i in range(n)})\n    assert sorted(map(tuple, tarjan(n, adj))) == brute == sorted(map(tuple, kosaraju(n, adj)))\nprint('SCC 검증 통과')                         # → SCC 검증 통과\n~~~\n\n## 4. 2-SAT: SCC의 대표 응용\n- 함의 그래프에서 x와 ¬x가 같은 SCC면 불만족, 아니면 타잔 번호(역위상)가 더 작은, 즉 위상상 뒤쪽 리터럴을 참으로 둔다. 예: 서비스 A·B 중 하나는 배치(A∨B), A면 C 필요(¬A∨C), B와 C는 같은 노드 불가(¬B∨¬C) → 해 A=참, B=거짓, C=참.\n\n~~~text\ntwo_sat(n, clauses):\n  for (a ∨ b) in clauses: add ¬a→b, ¬b→a\n  comp ← tarjan(함의 그래프 2n 정점)        # 역위상 번호\n  for x: if comp[x] = comp[¬x]: return 불만족\n         value[x] ← comp[x] < comp[¬x]      # 위상상 뒤쪽이 참\n~~~\n\n## 5. 실무 연결·최신 동향\n- 빌드·배포: Make/Bazel의 액션 그래프, Terraform은 리소스 의존 그래프(terraform graph)를 만들고 위상 순서로 병렬 적용한다. Airflow·Argo Workflows의 DAG는 사이클이 있으면 등록 단계에서 거부된다.\n- 패키지 관리자: 설치 순서는 위상 정렬, 순환 의존 묶음은 SCC로 찾아 한꺼번에 처리한다. systemd는 After=/Before= 순서 사이클을 감지해 경고 후 일부 작업을 버린다.\n- 데드락 탐지: 대기 그래프(wait-for graph)의 사이클 = 데드락. PostgreSQL은 deadlock_timeout(기본 1초) 경과 후 대기 그래프를 검사하고, 리눅스 lockdep은 락 획득 순서 그래프의 사이클을 잡는다.\n- 컴파일러: 제어 흐름 그래프의 SCC로 루프를 찾고, 데이터플로 분석을 응축 DAG 순서로 돌려 수렴을 빠르게 한다.\n\n> 기술사 포인트: 칸(진입차수)과 DFS(종료 역순) 두 방법을 모두 쓰고 \"왜 종료 역순인가\"를 간선 3가지 경우로 증명하라. SCC는 타잔·코사라주 비교표와 \"응축 그래프는 항상 DAG\"를 묶어 쓰고, 실무 사례(빌드 DAG·데드락 탐지·2-SAT)로 견해를 마무리한다.",
 "sum": "위상 정렬은 DAG에서만 존재하며 칸 알고리즘(진입차수 0 큐)이나 DFS 종료 역순으로 Θ(V+E)에 구하고, 두 방법 모두 사이클 탐지를 겸한다. SCC는 타잔(DFS 1회·low-link)이나 코사라주(DFS 2회·전치 그래프)로 Θ(V+E)에 구하며, SCC를 압축한 응축 그래프는 DAG라 2-SAT·순환 의존 분석·데드락 탐지에 쓰인다.",
 "essay": {
  "q": "방향 그래프 분석에 대하여 가. 위상 정렬의 칸 알고리즘과 DFS 기반 방법 및 정당성 나. 강연결 요소를 구하는 타잔·코사라주 알고리즘 비교 다. 응축 그래프와 2-SAT 응용 라. 빌드 시스템·워크플로·데드락 탐지 등 실무 적용",
  "intro": "의존 관계는 방향 그래프로 모델링되며, 실행 순서를 정하는 위상 정렬과 순환 의존을 묶어내는 SCC 분해는 빌드·배포·스케줄링·데드락 탐지의 핵심 연산이다.",
  "body": [
   "칸 알고리즘: 진입차수 0 큐, Θ(V+E), 출력 수 < V면 사이클, 큐의 각 시점이 병렬 실행 단계",
   "DFS 종료 역순: 간선 (u,v)에 대해 WHITE/BLACK이면 f[u]>f[v], GRAY는 역행 간선=사이클이라 DAG에 없음을 증명",
   "타잔(low-link, 스택, DFS 1회, 역위상 출력) vs 코사라주(DFS 2회, 전치 그래프, 위상 출력) 비교표",
   "응축 그래프는 DAG → 2-SAT(함의 그래프, x와 ¬x 같은 SCC면 불만족), 순환 의존 묶음 처리",
   "실무: Terraform·Bazel·Airflow DAG, graphlib, 대기 그래프 데드락 탐지(PostgreSQL), lockdep"
  ],
  "concl": "의존성은 시스템이 커질수록 사이클을 만들기 쉬우므로, 위상 정렬로 순서를 정하고 SCC로 순환을 조기에 드러내는 검사를 CI·배포 파이프라인에 내장하는 것이 바람직하다.",
  "kw": [
   "DAG",
   "진입차수",
   "종료 역순",
   "역행 간선",
   "타잔",
   "코사라주",
   "응축 그래프",
   "2-SAT",
   "데드락"
  ]
 },
 "rel": [
  "ap-graph",
  "ap-np-reduction",
  "ap-scheduling"
 ]
},
{
 "id": "ap-mst",
 "s": "ap",
 "area": "그래프 기초",
 "title": "최소 신장 트리와 유니온-파인드",
 "kw": [
  "컷 성질",
  "사이클 성질",
  "크루스컬",
  "프림",
  "유니온-파인드",
  "경로 압축",
  "α(n)",
  "보루프카"
 ],
 "cues": [
  [
   "최소 신장 트리(MST)의 정의와 유일성 조건은?",
   "연결된 무방향 가중 그래프에서 모든 정점을 잇는 간선 V−1개짜리 트리 중 가중치 합이 최소인 것. 간선 가중치가 모두 다르면 MST는 유일하다. 동점이 있으면 여러 MST가 있을 수 있지만 합은 같고, 정렬된 가중치 다중집합도 같다."
  ],
  [
   "컷 성질을 진술하고 교환 논증으로 증명하라.",
   "임의의 컷 (S, V−S)를 가로지르는 간선 중 가중치 최소인 간선 e는 어떤 MST에 포함된다. 증명: e를 포함하지 않는 MST T에 e를 더하면 사이클이 생기고, 그 사이클은 컷을 가로지르는 다른 간선 e′를 가진다. w(e) ≤ w(e′)이므로 T−e′+e도 신장 트리이며 합이 크지 않아 MST이다. 크루스컬·프림·보루프카는 모두 이 성질의 특수한 적용이다."
  ],
  [
   "크루스컬 알고리즘의 동작과 복잡도는?",
   "간선을 가중치 오름차순으로 정렬하고, 두 끝점이 서로 다른 집합(유니온-파인드 find 결과가 다름)일 때만 채택해 합친다. 같은 집합이면 사이클이라 기각, V−1개가 되면 종료. 정렬 O(E log E)=O(E log V)가 지배하고 유니온-파인드는 O(E α(V)). 간선이 이미 정렬돼 있거나 정수 가중치라 기수 정렬이 가능하면 거의 선형이다."
  ],
  [
   "유니온-파인드의 두 최적화와 α(n)의 의미는?",
   "① 경로 압축: find 시 지나간 노드를 루트에 직접 연결(또는 경로 절반화) ② 랭크(또는 크기) 기준 합집합: 낮은 트리를 높은 트리 밑에 붙임. 둘을 함께 쓰면 m번 연산이 O(m α(n))이며(타잔 1975), α는 역 아커만 함수로 우주 원자 수 수준의 n에서도 4 이하라 사실상 상수다. 랭크만 쓰면 O(log n), 압축만 써도 분할상환 O(log n)이다."
  ],
  [
   "프림 알고리즘의 복잡도를 자료구조별로 비교하라.",
   "① 배열(선형 탐색): O(V²) — 밀집 그래프에 최적 ② 이진 힙: O(E log V) ③ 피보나치 힙: O(E + V log V) — decrease-key가 분할상환 O(1). 실무에선 decrease-key 대신 새 항목을 넣고 꺼낼 때 낡은 항목을 버리는 지연 삭제 이진 힙(O(E log E))이 상수가 작아 흔히 쓰인다."
  ],
  [
   "크루스컬·프림·보루프카는 언제 각각 선택하는가?",
   "희소 그래프·간선 리스트 입력·이미 정렬된 간선 → 크루스컬. 밀집 그래프(E≈V²)·인접 행렬 → 배열 프림 O(V²). 병렬·분산 환경 → 보루프카(단계마다 모든 성분이 최소 출력 간선을 동시에 고르므로 성분 수가 절반 이하로 줄어 O(log V) 단계). 크루스컬의 중간 상태는 숲이라 군집화에 쓰고, 프림은 항상 한 덩어리 트리를 키운다."
  ],
  [
   "MST의 대표 응용과 흔한 오해는?",
   "응용: 통신망·전력망·배관의 최소 비용 연결 설계, 단일 연결 계층 군집화(크루스컬을 k개 성분에서 멈추면 군집 간 최소 간격을 최대화), 메트릭 TSP 2-근사, 이미지 분할(Felzenszwalb–Huttenlocher). 오해: 이더넷 STP(스패닝 트리 프로토콜)는 루트 브리지 기준 최단경로 트리를 만들며 MST가 아니고, MST의 두 정점 간 경로가 최단경로인 것도 아니다."
  ]
 ],
 "notes": "## 1. 정의와 정당성의 뼈대\n- MST: 연결 무방향 가중 그래프의 신장 트리(V−1개 간선) 중 가중치 합 최소. 가중치가 모두 다르면 유일.\n- **컷 성질**: 컷을 가로지르는 최소 간선은 안전하다(어떤 MST에 포함). **사이클 성질**: 사이클에서 유일한 최대 간선은 어떤 MST에도 없다. 크루스컬의 \"기각\"은 사이클 성질, \"채택\"과 프림의 확장은 컷 성질로 정당화된다.\n- 일반 틀(Generic-MST): 안전한 간선을 하나씩 더하는 탐욕법. 차이는 \"어떤 컷을 보느냐\"뿐이다.\n\n| 알고리즘 | 보는 컷 | 자료구조 | 시간 | 적합 |\n|---|---|---|---|---|\n| 크루스컬 | 채택 간선 양 끝 성분 | 정렬 + 유니온-파인드 | O(E log E) | 희소, 간선 리스트 |\n| 프림(배열) | 현재 트리 vs 나머지 | key 배열 | O(V²) | 밀집 |\n| 프림(이진 힙) | 동일 | 이진 힙 | O(E log V) | 일반 |\n| 프림(피보나치 힙) | 동일 | 피보나치 힙 | O(E + V log V) | 이론적 최적에 근접 |\n| 보루프카 | 각 성분 vs 나머지 | 성분별 최소 간선 | O(E log V) | 병렬·분산 |\n\n## 2. 단계별 추적 (예제 그래프 G)\nG: 정점 A~F, 간선 A-B 5, A-C 7, B-C 1, B-D 3, C-D 4, C-E 6, D-E 2, D-F 8, E-F 9, B-E 10 (가중치가 모두 달라 MST 유일).\n\n### 크루스컬 (가중치 오름차순, 유니온-파인드로 사이클 판정)\n| 단계 | 간선(w) | find(u), find(v) | 판정 | 집합 상태 |\n|---|---|---|---|---|\n| 1 | B-C(1) | 다름 | 채택 | {A} {B,C} {D} {E} {F} |\n| 2 | D-E(2) | 다름 | 채택 | {A} {B,C} {D,E} {F} |\n| 3 | B-D(3) | 다름 | 채택 | {A} {B,C,D,E} {F} |\n| 4 | C-D(4) | 같음 | 기각(사이클 C-B-D) | 변화 없음 |\n| 5 | A-B(5) | 다름 | 채택 | {A,B,C,D,E} {F} |\n| 6 | C-E(6) | 같음 | 기각 | 변화 없음 |\n| 7 | A-C(7) | 같음 | 기각 | 변화 없음 |\n| 8 | D-F(8) | 다름 | 채택 → V−1=5개, 종료 | {A,B,C,D,E,F} |\n- MST = {B-C 1, D-E 2, B-D 3, A-B 5, D-F 8}, 합 19. E-F(9), B-E(10)는 보지 않고 끝난다.\n\n### 프림 (시작 A, key = 트리와 잇는 최소 간선 가중치)\n| 단계 | 트리에 추가(간선) | 갱신 후 남은 정점 key(부모) |\n|---|---|---|\n| 0 | A (시작) | B 5(A), C 7(A), D ∞, E ∞, F ∞ |\n| 1 | B (A-B 5) | C 1(B), D 3(B), E 10(B), F ∞ |\n| 2 | C (B-C 1) | D 3(B), E 6(C), F ∞ |\n| 3 | D (B-D 3) | E 2(D), F 8(D) |\n| 4 | E (D-E 2) | F 8(D) (E-F 9는 8보다 커서 갱신 안 함) |\n| 5 | F (D-F 8) | 없음 |\n- 같은 MST(합 19)를 다른 순서로 얻는다. 크루스컬은 전역 최소 간선부터(숲이 합쳐짐), 프림은 트리 경계의 최소 간선부터(트리가 자람).\n\n~~~python\nimport heapq\nE = [('A','B',5),('A','C',7),('B','C',1),('B','D',3),('C','D',4),\n     ('C','E',6),('D','E',2),('D','F',8),('E','F',9),('B','E',10)]\nV = 'ABCDEF'\nparent, rank = {v: v for v in V}, {v: 0 for v in V}\ndef find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]          # 경로 절반화(경로 압축의 한 형태)\n        x = parent[x]\n    return x\ndef union(a, b):\n    a, b = find(a), find(b)\n    if a == b: return False                    # 같은 집합 → 사이클\n    if rank[a] < rank[b]: a, b = b, a\n    parent[b] = a; rank[a] += rank[a] == rank[b]   # 랭크 기준 합집합\n    return True\n\nklog, kmst = [], []\nfor u, v, w in sorted(E, key=lambda e: e[2]):\n    ok = union(u, v); klog.append(f'{u}{v}{\"+\" if ok else \"x\"}')\n    if ok: kmst.append(w)\n    if len(kmst) == len(V) - 1: break\nprint(klog, sum(kmst))  # → ['BC+', 'DE+', 'BD+', 'CDx', 'AB+', 'CEx', 'ACx', 'DF+'] 19\n\nadj = {v: [] for v in V}\nfor u, v, w in E: adj[u].append((w, v)); adj[v].append((w, u))\ndone, pq, plog, stale = set(), [(0, 'A', '-')], [], 0\nwhile pq:\n    w, u, p = heapq.heappop(pq)\n    if u in done: stale += 1; continue         # 지연 삭제: 낡은 항목 버림\n    done.add(u); plog.append((p + u, w))\n    for wv, v in adj[u]:\n        if v not in done: heapq.heappush(pq, (wv, v, u))\nprint(plog[1:], sum(w for _, w in plog), stale)\n# → [('AB', 5), ('BC', 1), ('BD', 3), ('DE', 2), ('DF', 8)] 19 5\n~~~\n\n## 3. 유니온-파인드와 복잡도 유도\n- 크루스컬 = 정렬 O(E log E) + find 2E번·union V−1번 O(E α(V)). log E ≤ 2 log V이므로 O(E log V).\n- 프림(이진 힙) = 정점 V번 extract-min O(V log V) + 간선마다 decrease-key 최대 E번 O(E log V) → O(E log V). 피보나치 힙은 decrease-key가 O(1) 분할상환이라 O(E + V log V).\n- 밀집 그래프(E=Θ(V²))에서는 배열 프림 O(V²)가 힙 기반 O(V² log V)보다 낫다. 위 예제처럼 지연 삭제 힙은 낡은 항목 5개를 버리는 비용을 치르지만 구현이 간단하다.\n\n~~~python\nimport heapq, itertools, random\ndef find(p, x):\n    while p[x] != x: p[x] = p[p[x]]; x = p[x]\n    return x\ndef kruskal(n, E):\n    p, t = list(range(n)), 0\n    for u, v, w in sorted(E, key=lambda e: e[2]):\n        a, b = find(p, u), find(p, v)\n        if a != b: p[a] = b; t += w\n    return t\ndef prim(n, E):\n    adj = [[] for _ in range(n)]\n    for u, v, w in E: adj[u].append((w, v)); adj[v].append((w, u))\n    seen, pq, t = set(), [(0, 0)], 0\n    while pq:\n        w, u = heapq.heappop(pq)\n        if u in seen: continue\n        seen.add(u); t += w\n        for e in adj[u]: heapq.heappush(pq, e)\n    return t\ndef boruvka(n, E):          # 각 성분이 최소 출력 간선을 동시에 선택\n    p, t, comps, rounds = list(range(n)), 0, n, 0\n    while comps > 1:\n        best = {}\n        for i, (u, v, w) in enumerate(E):\n            a, b = find(p, u), find(p, v)\n            for c in (a, b) if a != b else ():\n                if c not in best or (w, i) < best[c][:2]: best[c] = (w, i, u, v)  # 동점은 번호로\n        for w, i, u, v in set(best.values()):\n            a, b = find(p, u), find(p, v)\n            if a != b: p[a] = b; t += w; comps -= 1\n        rounds += 1\n    return t, rounds\ndef brute(n, E):            # V−1개 간선 조합 전수조사\n    best = float('inf')\n    for sub in itertools.combinations(E, n - 1):\n        p = list(range(n)); ok = True\n        for u, v, _ in sub:\n            a, b = find(p, u), find(p, v)\n            if a == b: ok = False; break\n            p[a] = b\n        if ok: best = min(best, sum(w for *_, w in sub))\n    return best\nrandom.seed(42)\nfor _ in range(300):\n    n = random.randint(2, 6)\n    E = [(i, random.randrange(i), random.randint(1, 5)) for i in range(1, n)]   # 연결 보장\n    E += [(u, v, random.randint(1, 5)) for u in range(n) for v in range(u) if random.random() < 0.4]\n    t, r = boruvka(n, E)\n    assert kruskal(n, E) == prim(n, E) == t == brute(n, E) and r <= (n - 1).bit_length()\nprint('크루스컬=프림=보루프카=전수조사 (동점 포함)')  # → 크루스컬=프림=보루프카=전수조사 (동점 포함)\n~~~\n\n## 4. 한계·이론 동향\n- 비교 기반 결정론적 최선: 샤젤(Chazelle 2000) O(E α(E,V)), 페티-라마찬드란(2002)은 최적 알고리즘을 제시했지만 그 정확한 복잡도는 미해결. 무작위 알고리즘(Karger–Klein–Tarjan 1995)은 기대 선형 O(E).\n- 방향 그래프의 최소 신장 수형도(arborescence)는 탐욕이 통하지 않아 추–리우/에드먼즈 알고리즘이 필요하다. 차수 제한·스타이너 트리 변형은 NP-hard.\n\n## 5. 실무 연결\n- 네트워크 설계: 데이터센터 간 전용선·광케이블·전력망의 최소 비용 연결 초안. 실제로는 이중화 요구 때문에 MST에 간선을 추가해 2-간선 연결로 보강한다.\n- 군집화: 크루스컬을 k개 성분에서 멈추면 단일 연결(single-linkage) 계층 군집. 로그·트레이스 유사도 군집, HDBSCAN 내부도 상호 도달 거리 그래프의 MST를 쓴다.\n- 근사: 메트릭 TSP 2-근사(MST 전위 순회), 크리스토피데스 1.5-근사의 출발점.\n- 주의: STP는 루트 브리지까지의 경로 비용 기준 최단경로 트리이며 MST가 아니다.\n\n> 기술사 포인트: \"컷 성질 증명 → 크루스컬·프림 단계별 표(같은 그래프) → 자료구조별 복잡도 표 → 밀집/희소/병렬 선택 기준\" 순서로 쓰면 116회형 문제에 그대로 대응된다. 기각 단계에서 \"find 결과가 같아 사이클\"을 반드시 명시하라.",
 "sum": "MST는 컷 성질(컷을 가로지르는 최소 간선은 안전)로 정당화되는 탐욕 알고리즘으로 구한다. 크루스컬은 간선 정렬과 유니온-파인드(경로 압축+랭크, O(α(n)))로 O(E log E), 프림은 이진 힙 O(E log V)·피보나치 힙 O(E + V log V)·배열 O(V²)이며, 희소엔 크루스컬, 밀집엔 배열 프림, 병렬엔 보루프카를 고른다.",
 "essay": {
  "q": "최소 신장 트리(MST)에 대하여 가. 정의와 컷 성질을 이용한 정당성 증명 나. 주어진 그래프에서 크루스컬과 프림 알고리즘으로 MST를 구하는 과정(단계별) 다. 유니온-파인드 최적화와 두 알고리즘의 복잡도 비교 및 선택 기준 라. 응용 분야",
  "intro": "MST는 모든 지점을 최소 비용으로 연결하는 문제로, 탐욕 선택이 최적해를 보장하는 대표 사례이며 네트워크 설계·군집화·근사 알고리즘의 기반이다.",
  "body": [
   "정의(V−1개 간선, 합 최소, 가중치 상이 시 유일), 컷 성질·사이클 성질과 교환 논증 증명",
   "크루스컬 단계별 표: 오름차순 간선, find 비교, 채택/기각(사이클), 집합 상태 변화, V−1개에서 종료",
   "프림 단계별 표: 시작 정점, key·부모 갱신, 최소 key 정점 추가, 같은 MST를 다른 순서로 얻음",
   "유니온-파인드(경로 압축·랭크, O(m α(n))), 크루스컬 O(E log E), 프림 배열 O(V²)/이진 힙 O(E log V)/피보나치 힙 O(E + V log V), 보루프카 O(log V) 단계 병렬",
   "응용: 통신망·전력망 설계, 단일 연결 군집화, 메트릭 TSP 2-근사, STP는 MST가 아님"
  ],
  "concl": "실무에서는 MST를 최종 설계가 아닌 하한·초안으로 쓰고 이중화·용량 제약을 더해 보강하는 것이 바람직하며, 그래프 밀도와 실행 환경(단일/병렬)에 맞는 알고리즘 선택이 성능을 좌우한다.",
  "kw": [
   "컷 성질",
   "교환 논증",
   "크루스컬",
   "프림",
   "유니온-파인드",
   "경로 압축",
   "α(n)",
   "O(E log V)",
   "보루프카"
  ]
 },
 "rel": [
  "dt-greedy",
  "ap-graph",
  "dt-approx"
 ]
},
{
 "id": "ap-graph-adv",
 "s": "ap",
 "area": "그래프 기초",
 "title": "오일러·해밀턴 경로와 단절점·브리지",
 "kw": [
  "오일러 경로",
  "히어홀처",
  "해밀턴 경로",
  "NP-완전",
  "단절점",
  "브리지",
  "low-link",
  "이중 연결 요소",
  "그래프 색칠"
 ],
 "cues": [
  [
   "오일러 경로·회로의 존재 조건을 무방향·방향 그래프로 나누어 쓰라.",
   "무방향: 간선이 있는 정점이 모두 한 연결 요소에 있고, 홀수 차수 정점이 0개면 회로, 정확히 2개면 그 둘을 끝점으로 하는 경로가 존재. 방향: 약연결이고 모든 정점에서 진입=진출이면 회로, 시작 정점 out−in=1·끝 정점 in−out=1·나머지 같으면 경로. 쾨니히스베르크 다리는 홀수 차수 정점 4개라 불가능(오일러 1736)."
  ],
  [
   "히어홀처 알고리즘의 동작과 O(E)인 이유는?",
   "스택에 시작 정점을 넣고, 스택 꼭대기 정점에 미사용 간선이 있으면 따라가 사용 표시 후 push, 없으면 pop해서 경로 앞쪽에 확정한다. 각 간선은 한 번만 사용되고 정점별 인접 포인터는 앞으로만 움직이므로 전체 Θ(V+E). 매 단계 브리지를 피하는 Fleury 알고리즘은 브리지 검사 때문에 O(E²)이다."
  ],
  [
   "오일러 경로는 다항 시간인데 해밀턴 경로는 왜 NP-완전인가? 정확 해법은?",
   "오일러(모든 간선 한 번)는 차수 짝수라는 국소 조건으로 판정되지만, 해밀턴(모든 정점 한 번)은 그런 국소 특성이 없어 결정 문제가 NP-완전이다(카프 1972, 정점 덮개 등에서 환원). 정확 해법은 비트마스크 DP O(2ⁿ·n²)(벨만·헬드-카프)로 n!보다 훨씬 작다. 충분조건으로 디랙 정리(최소 차수 ≥ n/2이면 해밀턴 회로), 오레 정리가 있다."
  ],
  [
   "low-link로 단절점과 브리지를 판정하는 조건은?",
   "DFS에서 low[u] = u의 서브트리에서 역행 간선 하나로 닿는 최소 disc. ① 비루트 u는 어떤 자식 v에 대해 low[v] ≥ disc[u]이면 단절점(v 서브트리가 u를 거치지 않고는 위로 못 감) ② 루트는 DFS 자식이 2개 이상이면 단절점 ③ 트리 간선 (u,v)는 low[v] > disc[u]이면 브리지. 평행 간선은 간선 번호로 부모 간선만 건너뛰어야 한다. 전체 Θ(V+E)."
  ],
  [
   "이중 연결 요소(BCC)란 무엇이며 네트워크에서 어떻게 쓰는가?",
   "정점 이중 연결 요소는 단절점이 없는 극대 부분그래프(어떤 정점 하나를 지워도 연결 유지), 간선 이중 연결 요소는 브리지가 없는 극대 부분그래프다. 블록-단절점 트리로 구조를 요약한다. 네트워크에서 단절점=단일 장애점(SPOF) 장비, 브리지=단일 링크이므로 이중화 우선순위를 정하는 데 쓴다."
  ],
  [
   "그래프 색칠은 레지스터 할당과 어떻게 연결되는가?",
   "동시에 살아 있는 변수끼리 간선을 둔 간섭 그래프를 레지스터 수 k색으로 칠하는 문제다. k-색칠 판정은 k ≥ 3에서 NP-완전이므로 체이틴식 할당은 차수 < k 정점을 제거(simplify)하며 스택에 쌓고 막히면 메모리로 spill하는 휴리스틱을 쓴다. 탐욕 색칠은 최대 Δ+1색을 보장하지만 순서가 나쁘면 이분 그래프에도 많은 색을 쓴다. JIT는 속도를 위해 선형 스캔 할당을 쓰기도 한다."
  ],
  [
   "평면 그래프의 핵심 성질은?",
   "오일러 공식 V−E+F=2(연결 평면 그래프), 이로부터 단순 평면 그래프는 E ≤ 3V−6이라 K5는 비평면, 삼각형 없는 경우 E ≤ 2V−4라 K3,3도 비평면. 쿠라토프스키 정리: 평면 ⇔ K5·K3,3의 세분을 포함하지 않음. 4색 정리(1976, 컴퓨터 보조 증명), 평면성 판정은 선형 시간(Hopcroft–Tarjan 1974). 응용: PCB·VLSI 배선."
  ]
 ],
 "notes": "## 1. 개념과 비교\n- **오일러 경로**: 모든 간선을 정확히 한 번 지나는 경로(시작=끝이면 회로). **해밀턴 경로**: 모든 정점을 정확히 한 번 지나는 경로.\n- **단절점(articulation point)**: 지우면 연결 요소가 늘어나는 정점. **브리지(bridge)**: 지우면 연결 요소가 늘어나는 간선. 둘 다 DFS 한 번(low-link)으로 Θ(V+E).\n\n| 문제 | 판정 기준 | 복잡도 | 대표 알고리즘 |\n|---|---|---|---|\n| 오일러 경로/회로 | 연결 + 홀수 차수 0 또는 2개 | Θ(V+E) | 히어홀처 |\n| 해밀턴 경로/회로 | 국소 조건 없음 | NP-완전, 정확 해법 O(2ⁿ·n²) | 비트마스크 DP, 백트래킹 |\n| 단절점·브리지 | low[v] ≥ disc[u] / low[v] > disc[u] | Θ(V+E) | 타잔 low-link |\n| k-색칠 (k ≥ 3) | 없음 | NP-완전 | 탐욕(Δ+1), DSATUR, 체이틴 |\n| 2-색칠 | 홀수 사이클 없음 | Θ(V+E) | BFS 이분 판정 |\n\n## 2. 오일러 경로와 히어홀처 알고리즘\n- 정당성: 짝수 차수 그래프에서는 어느 정점에서 출발해도 막히는 곳이 출발점뿐이라 닫힌 순회가 생기고, 남은 간선의 순회를 끼워 넣으면(splice) 전체 회로가 된다. 스택 구현은 이 끼워 넣기를 자동으로 한다.\n\n~~~python\nimport random\nfrom collections import Counter, defaultdict\ndef euler_path(edges):\n    '''무방향 멀티그래프의 오일러 경로(없으면 None), 히어홀처 Θ(V+E)'''\n    adj, deg = defaultdict(list), Counter()\n    for i, (u, v) in enumerate(edges):\n        adj[u].append((v, i)); adj[v].append((u, i)); deg[u] += 1; deg[v] += 1\n    odd = [x for x in deg if deg[x] % 2]\n    if len(odd) not in (0, 2): return None     # 홀수 차수 정점은 0개 또는 2개\n    used, ptr = [False] * len(edges), defaultdict(int)\n    stack, path = [odd[0] if odd else edges[0][0]], []\n    while stack:\n        u = stack[-1]\n        while ptr[u] < len(adj[u]) and used[adj[u][ptr[u]][1]]: ptr[u] += 1\n        if ptr[u] == len(adj[u]): path.append(stack.pop())   # 막히면 확정\n        else:\n            v, i = adj[u][ptr[u]]; used[i] = True; stack.append(v)\n    return path[::-1] if len(path) == len(edges) + 1 else None  # 비연결이면 실패\n\nkonig = [('A','B'), ('A','B'), ('A','C'), ('A','C'), ('A','D'), ('B','D'), ('C','D')]\nhouse = [(1,2), (2,3), (3,4), (4,1), (1,3), (2,4), (3,5), (4,5)]   # 집 모양 한붓그리기\nprint(euler_path(konig), euler_path(house))    # → None [1, 2, 3, 4, 1, 3, 5, 4, 2]\n\nrandom.seed(5)                                 # 오일러 정리(존재 조건)와 결과 검증\nfor _ in range(300):\n    n = random.randint(1, 6)\n    es = [(random.randrange(n), random.randrange(n)) for _ in range(random.randint(1, 8))]\n    deg = Counter(x for e in es for x in e)\n    seen, st = {es[0][0]}, [es[0][0]]\n    while st:\n        u = st.pop()\n        for a, b in es:\n            for x, y in ((a, b), (b, a)):\n                if x == u and y not in seen: seen.add(y); st.append(y)\n    cond = sum(d % 2 for d in deg.values()) in (0, 2) and seen == set(deg)\n    p = euler_path(es)\n    assert (p is not None) == cond\n    if p: assert Counter(frozenset(e) for e in zip(p, p[1:])) == Counter(frozenset(e) for e in es)\nprint('오일러 경로 검증 통과')                 # → 오일러 경로 검증 통과\n~~~\n\n## 3. 단절점·브리지 (low-link)\n- disc[u]: DFS 발견 순서, low[u]: u의 서브트리에서 (트리 간선으로 내려간 뒤) 역행 간선 하나로 닿는 최소 disc.\n- 직관: 자식 v의 서브트리가 u보다 위로 올라가는 역행 간선이 없으면(low[v] ≥ disc[u]) u를 지우는 순간 v 서브트리가 고립된다. u 자신에게도 못 닿으면(low[v] > disc[u]) 간선 u-v가 유일한 연결, 즉 브리지다.\n\n~~~python\nimport random, sys\nsys.setrecursionlimit(10_000)\ndef cut_vertices_bridges(n, edges):\n    adj = [[] for _ in range(n)]\n    for i, (u, v) in enumerate(edges): adj[u].append((v, i)); adj[v].append((u, i))\n    disc, low, t, aps, brs = [-1] * n, [0] * n, [0], set(), []\n    def dfs(u, pe):                            # pe: 들어온 간선 번호(평행 간선 구분)\n        disc[u] = low[u] = t[0]; t[0] += 1; child = 0\n        for v, i in adj[u]:\n            if i == pe: continue\n            if disc[v] < 0:\n                child += 1; dfs(v, i); low[u] = min(low[u], low[v])\n                if low[v] > disc[u]: brs.append(tuple(sorted((u, v))))\n                if pe != -1 and low[v] >= disc[u]: aps.add(u)\n            else:\n                low[u] = min(low[u], disc[v])  # 역행 간선\n        if pe == -1 and child >= 2: aps.add(u) # 루트 규칙\n    for s in range(n):\n        if disc[s] < 0: dfs(s, -1)\n    return sorted(aps), sorted(brs)\n\n# 네트워크: 코어 삼각형 0-1-2, 단일 링크 2-3, 집선 삼각형 3-4-5, 단일 링크 5-6\nnet = [(0,1), (1,2), (2,0), (2,3), (3,4), (4,5), (5,3), (5,6)]\nprint(cut_vertices_bridges(7, net))            # → ([2, 3, 5], [(2, 3), (5, 6)])\nprint(cut_vertices_bridges(7, net + [(2, 3)])) # → ([2, 3, 5], [(5, 6)])  링크 이중화\n\ndef ncomp(n, es, dead=-1):                     # 정점 dead를 지운 뒤 연결 요소 수\n    p = list(range(n))\n    def f(x):\n        while p[x] != x: x = p[x]\n        return x\n    for u, v in es:\n        if dead not in (u, v): p[f(u)] = f(v)\n    return len({f(x) for x in range(n) if x != dead})\nrandom.seed(11)\nfor _ in range(300):\n    n = random.randint(1, 8)\n    es = [(u, v) for u in range(n) for v in range(u) if random.random() < 0.35]\n    es += random.sample(es, min(2, len(es)))   # 평행 간선 섞기\n    aps, brs = cut_vertices_bridges(n, es); base = ncomp(n, es)\n    iso = lambda x: all(x not in e for e in es)\n    assert aps == [x for x in range(n) if ncomp(n, es, x) > base - iso(x)]\n    assert brs == sorted({tuple(sorted(e)) for k, e in enumerate(es) if ncomp(n, es[:k] + es[k+1:]) > base})\nprint('단절점·브리지 검증 통과')               # → 단절점·브리지 검증 통과\n~~~\n- 두 번째 출력처럼 2-3 링크를 평행으로 이중화해도 정점 2·3은 여전히 단절점이다. 링크 이중화(간선)와 장비 이중화(정점)는 다른 문제다.\n\n## 4. 해밀턴 경로와 그래프 색칠: 지수 시간의 세계\n- 해밀턴 경로 정확 해법: dp[S][v] = 집합 S를 정확히 한 번씩 방문하고 v에서 끝나는 경로 존재 여부, O(2ⁿ·n²). n=20이면 약 4.2×10⁸, 순열 전수 20!≈2.4×10¹⁸과 비교된다.\n- 탐욕 색칠의 함정: 크라운 그래프(uᵢ–vⱼ, i≠j)는 이분 그래프라 2색이면 되지만 u₀ v₀ u₁ v₁ … 순서로 탐욕 색칠하면 n/2색을 쓴다.\n\n~~~python\ndef greedy_color(n, adj, order):\n    col = {}\n    for u in order:\n        used = {col[v] for v in adj[u] if v in col}\n        col[u] = next(c for c in range(n) if c not in used)   # 가장 작은 빈 색\n    return max(col.values()) + 1\nm = 4; n = 2 * m                               # 크라운 그래프 u0..u3, v0..v3\nadj = [[] for _ in range(n)]\nfor i in range(m):\n    for j in range(m):\n        if i != j: adj[i].append(m + j); adj[m + j].append(i)\nbad = [x for i in range(m) for x in (i, m + i)]\nprint(greedy_color(n, adj, range(n)), greedy_color(n, adj, bad))  # → 2 4\n\ndef ham_path(n, adj):                          # 비트마스크 DP O(2ⁿ·n²)\n    ok = [[False] * n for _ in range(1 << n)]\n    for v in range(n): ok[1 << v][v] = True\n    for S in range(1 << n):\n        for v in range(n):\n            if ok[S][v]:\n                for w in adj[v]:\n                    if not S >> w & 1: ok[S | 1 << w][w] = True\n    return any(ok[-1])\npetersen = [[1, 4, 5], [0, 2, 6], [1, 3, 7], [2, 4, 8], [3, 0, 9],\n            [0, 7, 8], [1, 8, 9], [2, 9, 5], [3, 5, 6], [4, 6, 7]]\nprint(ham_path(10, petersen))                  # → True  (해밀턴 경로는 있고 회로는 없음)\n~~~\n\n## 5. 실무 연결\n- 네트워크 장애점 분석: 토폴로지 그래프에서 단절점 = SPOF 장비, 브리지 = 단일 링크. 클러스터·데이터센터 간 연결, 서비스 의존 그래프(방향 그래프면 지배자 트리 분석)에 적용한다.\n- 오일러 경로: 유전체 조립의 드 브라윈(de Bruijn) 그래프, 도로 점검·제설 경로(중국인 우편배달부 문제 = 홀수 차수 정점 최소 매칭 + 오일러 회로).\n- 레지스터 할당: GCC의 IRA는 그래프 색칠 기반, LLVM의 최적화 빌드 기본 할당기는 greedy 방식, 일부 JIT는 선형 스캔. 주파수 배정·시험 시간표·쿠버네티스 안티 어피니티 배치도 색칠 문제로 모델링된다.\n\n> 기술사 포인트: \"오일러(간선, 차수 조건, Θ(V+E)) vs 해밀턴(정점, NP-완전, O(2ⁿ·n²))\" 대비표를 먼저 제시하고, 단절점·브리지는 low-link 조건 세 줄(비루트·루트·브리지)을 정확히 쓴 뒤 네트워크 SPOF 분석 사례로 견해를 붙인다.",
 "sum": "오일러 경로는 연결성과 홀수 차수 정점 0·2개라는 국소 조건으로 판정되어 히어홀처로 Θ(V+E)에 구하지만, 해밀턴 경로는 NP-완전이라 비트마스크 DP O(2ⁿ·n²) 같은 지수 해법이 필요하다. 단절점·브리지는 DFS low-link(low[v] ≥ disc[u], low[v] > disc[u], 루트는 자식 2개)로 Θ(V+E)에 찾으며 네트워크 단일 장애점 분석에 쓰이고, 그래프 색칠은 레지스터 할당의 모델이다.",
 "essay": {
  "q": "그래프의 경로와 연결성에 대하여 가. 오일러 경로의 존재 조건과 히어홀처 알고리즘 나. 해밀턴 경로가 NP-완전인 이유와 정확·근사 해법 다. 단절점·브리지의 low-link 판정 원리 라. 네트워크 단일 장애점 분석과 그래프 색칠(레지스터 할당) 적용",
  "intro": "모든 간선을 한 번 지나는 오일러 경로와 모든 정점을 한 번 지나는 해밀턴 경로는 문장은 비슷하지만 다항 시간과 NP-완전으로 갈리는 대표 대비 사례이며, 단절점·브리지는 네트워크 신뢰성 분석의 기본 도구이다.",
  "body": [
   "오일러 정리: 연결 + 홀수 차수 0(회로)/2(경로), 방향 그래프 진입·진출 조건, 히어홀처 스택 구현 Θ(V+E), Fleury O(E²)와 비교",
   "해밀턴: 국소 조건 부재, 카프 21 문제의 NP-완전, 비트마스크 DP O(2ⁿ·n²), 디랙·오레 충분조건, TSP와의 관계",
   "low-link: disc/low 정의, 비루트 low[v] ≥ disc[u], 루트 자식 2개 이상, 브리지 low[v] > disc[u], 평행 간선 처리",
   "이중 연결 요소·블록-단절점 트리, 네트워크 SPOF·단일 링크 탐지와 이중화 우선순위",
   "그래프 색칠: k ≥ 3 NP-완전, 탐욕 Δ+1과 순서 함정, 체이틴 레지스터 할당·선형 스캔, 평면 그래프 4색 정리"
  ],
  "concl": "네트워크·의존성 그래프에 단절점·브리지 검사를 주기적으로 적용하면 설계상 SPOF를 정량적으로 찾을 수 있으며, NP-완전 문제는 문제 규모를 보고 정확 해법과 휴리스틱을 구분해 적용해야 한다.",
  "kw": [
   "오일러 정리",
   "홀수 차수",
   "히어홀처",
   "NP-완전",
   "비트마스크 DP",
   "low-link",
   "단절점",
   "브리지",
   "레지스터 할당"
  ]
 },
 "rel": [
  "ap-graph",
  "ap-np-reduction",
  "dt-dp-advanced"
 ]
}
);
