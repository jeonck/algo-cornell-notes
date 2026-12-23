/* 알고리즘 코넬 노트 데이터 (ap2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ap-sssp",
 "s": "ap",
 "area": "최단경로·흐름",
 "title": "단일 출발 최단경로: 다익스트라·벨만-포드",
 "kw": [
  "이완",
  "다익스트라",
  "벨만-포드",
  "음수 사이클",
  "DAG 최단경로",
  "0-1 BFS",
  "OSPF·RIP",
  "정렬 장벽"
 ],
 "cues": [
  [
   "이완(relaxation)이란 무엇이며 SSSP 알고리즘들은 무엇으로 구별되는가?",
   "d[u]+w(u,v) < d[v]이면 d[v]를 줄이고 prev[v]=u로 바꾸는 연산이다. d[v]는 언제나 실제 거리 δ(s,v) 이상이고(상한 성질), 최단경로의 간선을 순서대로 한 번씩 이완하면 d[v]=δ(s,v)가 된다(경로 이완 성질). 알고리즘의 차이는 이완 순서뿐이다: 다익스트라는 거리 순(탐욕), 벨만-포드는 전체 간선을 V-1회, DAG는 위상 순서로 이완한다."
  ],
  [
   "다익스트라가 정확한 이유와 음수 간선에서 틀리는 이유는?",
   "불변식: 큐에서 꺼낸 u는 d[u]=δ(s,u)이다. 더 짧은 경로가 있다면 그 경로에서 처음 나오는 미확정 정점 y에 대해 d[y]=δ(s,y)≤δ(s,u)≤d[u]≤d[y]가 되어 모두 같아진다. 가운데 δ(s,y)≤δ(s,u)는 경로 뒷부분이 비용을 줄이지 않는다는 비음수 가정에서 나온다. 음수 간선이 있으면 나중에 확정되는 정점을 거쳐 이미 확정한 거리가 더 줄어들 수 있어 확정이 틀린다."
  ],
  [
   "다익스트라의 복잡도는 우선순위 큐에 따라 어떻게 달라지는가?",
   "① 정렬 안 된 배열: O(V²), 밀집 그래프(E≈V²)에 유리 ② 이진 힙: O((V+E) log V), 파이썬 heapq의 지연 삭제는 O(E log E)=O(E log V) ③ 피보나치 힙: decrease-key가 분할상환 O(1)이라 O(E+V log V) ④ 정수 가중치 최대 C: 버킷(Dial) O(E+VC)."
  ],
  [
   "벨만-포드가 V-1 라운드로 충분한 이유와 음수 사이클을 찾는 방법은?",
   "음수 사이클이 없으면 최단경로는 단순 경로라 간선이 V-1개 이하이고, 라운드 i가 끝나면 간선 i개 이하인 최단경로가 모두 확정된다(경로 이완 성질). 그래서 O(VE)이다. V번째 라운드에서도 이완이 일어나면 출발점에서 닿는 음수 사이클이 있다. 바뀐 것이 없는 라운드에서 멈추는 조기 종료와, 바뀐 정점만 큐에 넣는 SPFA(최악은 여전히 O(VE))가 실무 변형이다."
  ],
  [
   "DAG 최단경로와 0-1 BFS는 언제 쓰며 복잡도는?",
   "DAG 최단경로: 위상 순서대로 각 정점의 나가는 간선을 한 번씩 이완하면 O(V+E)이고 음수 간선도 된다. 가중치 부호를 뒤집으면 최장경로, 곧 CPM/PERT의 임계 경로가 된다. 0-1 BFS: 가중치가 0 또는 1이면 0 간선은 덱 앞, 1 간선은 덱 뒤에 넣어 O(V+E)로 다익스트라를 대신한다."
  ],
  [
   "OSPF와 RIP는 각각 어떤 최단경로 알고리즘에 기반하며 무엇이 다른가?",
   "OSPF(링크 상태): LSA를 플러딩해 모든 라우터가 같은 토폴로지 DB를 갖고 각자 다익스트라(SPF)를 돌린다. 수렴이 빠르지만 CPU·메모리를 더 쓴다. RIP(거리 벡터): 이웃과 거리 벡터만 주고받는 분산 벨만-포드이다. 홉 수 15가 최대(16=무한대)이고, 무한 카운팅 문제를 split horizon·poison reverse·hold-down으로 완화한다."
  ],
  [
   "2025년 \"정렬 장벽\" 돌파 연구와 2024년 다익스트라 보편적 최적성 연구는 모순인가?",
   "아니다. Duan 등(STOC 2025 최우수 논문)은 방향 그래프·비음수 실수 가중치·비교-덧셈 모델에서 결정론적 O(m log^(2/3) n) SSSP로 희소 그래프의 O(m+n log n)을 처음 넘었다. 거리 값만 구하면 되므로 정점을 거리 순으로 정렬하지 않아도 된다. Haeupler 등(FOCS 2024 최우수 논문 표창)은 정점을 거리 순서로 내놓아야 하는 문제에서 working-set 힙을 쓴 다익스트라가 모든 그래프 구조에 대해 최적임을 보였다. 두 결과는 푸는 문제의 정의가 다르다."
  ]
 ],
 "notes": "## 1. 정의와 선택 기준\n- 단일 출발 최단경로(SSSP): 출발점 s에서 모든 정점 v까지의 최단 거리 δ(s,v)와 최단경로 트리(prev 포인터)를 구한다.\n- s에서 닿는 음수 사이클이 있으면 그 사이클을 돌수록 비용이 줄어 δ=−∞이고 최단경로가 정의되지 않는다. 이것을 판정하는 것도 문제의 일부다.\n\n| 가중치 조건 | 알고리즘 | 시간 | 비고 |\n|---|---|---|---|\n| 가중치 없음 | BFS | O(V+E) | 간선 수가 거리 |\n| 0 또는 1 | 0-1 BFS | O(V+E) | 덱 사용 |\n| DAG(음수 허용) | 위상 순서 이완 | O(V+E) | 최장경로·임계 경로 |\n| 비음수 | 다익스트라 | O((V+E) log V), 피보나치 O(E+V log V) | 탐욕 |\n| 음수 허용 | 벨만-포드 | O(VE) | 음수 사이클 탐지 |\n\n## 2. 다익스트라: 거리 순으로 확정\n- 확정 집합 S에 가장 가까운 미확정 정점 u를 꺼내 확정하고, u에서 나가는 간선을 이완한다. 전형적인 탐욕(greedy) 선택이다.\n- 정당성은 단서 질문 2의 귀류법이다. 핵심 가정 하나는 \"간선 비용 ≥ 0이면 경로를 늘려도 비용이 줄지 않는다\"이다.\n- 아래는 CLRS 예제 그래프의 거리 테이블 변화다. 한 줄이 정점 하나를 확정한 직후다.\n\n~~~python\nimport heapq\nG = {'s': {'t': 10, 'y': 5}, 't': {'x': 1, 'y': 2}, 'x': {'z': 4},\n     'y': {'t': 3, 'x': 9, 'z': 2}, 'z': {'s': 7, 'x': 6}}\n\ndef dijkstra(G, src):\n    INF = float('inf')\n    dist = {v: INF for v in G}; dist[src] = 0\n    prev, done, pq = {}, set(), [(0, src)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if u in done:\n            continue                          # 지연 삭제: 낡은 항목은 버림\n        done.add(u)                           # 이 순간 dist[u] 확정\n        for v, w in G[u].items():\n            if v not in done and d + w < dist[v]:    # 이완\n                dist[v], prev[v] = d + w, u\n                heapq.heappush(pq, (dist[v], v))\n        print(f'확정 {u} |', ' '.join(f'{v}:{\"∞\" if dist[v] == INF else dist[v]:>2}' for v in G))\n    return dist, prev\n\ndist, prev = dijkstra(G, 's')\n# 확정 s | s: 0 t:10 x: ∞ y: 5 z: ∞\n# 확정 y | s: 0 t: 8 x:14 y: 5 z: 7\n# 확정 z | s: 0 t: 8 x:13 y: 5 z: 7\n# 확정 t | s: 0 t: 8 x: 9 y: 5 z: 7\n# 확정 x | s: 0 t: 8 x: 9 y: 5 z: 7\npath, v = ['x'], 'x'\nwhile v != 's':\n    v = prev[v]; path.append(v)\nprint('→'.join(path[::-1]), dist['x'])   # → s→y→t→x 9\n~~~\n\n## 3. 벨만-포드: 모든 간선을 V-1번\n- 라운드 i가 끝나면 \"간선 i개 이하로 가는 최단 거리\"가 확정된다. DP로 보면 d_i(v)=min(d_(i-1)(v), min_u d_(i-1)(u)+w(u,v))이다.\n- V번째 라운드에서 또 줄어드는 간선이 있으면 음수 사이클이다. 아래 코드는 음수 간선 때문에 다익스트라가 틀리는 반례도 함께 보여 준다.\n\n~~~python\nimport heapq, random\nINF = float('inf')\ndef bellman_ford(V, E, s, trace=False):\n    d = {v: INF for v in V}; d[s] = 0\n    for r in range(1, len(V)):                # V-1 라운드\n        changed = False\n        for u, v, w in E:\n            if d[u] + w < d[v]: d[v] = d[u] + w; changed = True\n        if trace: print(f'라운드 {r} |', ' '.join(f'{v}:{\"∞\" if d[v] == INF else d[v]:>2}' for v in V))\n        if not changed: break                 # 조기 종료\n    if any(d[u] + w < d[v] for u, v, w in E): return None   # V번째 검사: 음수 사이클\n    return d\n\ndef dijkstra(V, E, s):\n    adj = {v: [] for v in V}\n    for u, v, w in E: adj[u].append((v, w))\n    d = {v: INF for v in V}; d[s] = 0; done = set(); pq = [(0, s)]\n    while pq:\n        du, u = heapq.heappop(pq)\n        if u in done: continue\n        done.add(u)\n        for v, w in adj[u]:\n            if v not in done and du + w < d[v]: d[v] = du + w; heapq.heappush(pq, (d[v], v))\n    return d\n\nV = list('stxyz')\nE = [('t','x',5), ('t','y',8), ('t','z',-4), ('x','t',-2), ('y','x',-3),\n     ('y','z',9), ('z','x',7), ('z','s',2), ('s','t',6), ('s','y',7)]\nprint(bellman_ford(V, E, 's', trace=True))\n# 라운드 1 | s: 0 t: 6 x: ∞ y: 7 z: ∞\n# 라운드 2 | s: 0 t: 6 x: 4 y: 7 z: 2\n# 라운드 3 | s: 0 t: 2 x: 4 y: 7 z: 2\n# 라운드 4 | s: 0 t: 2 x: 4 y: 7 z:-2\n# → {'s': 0, 't': 2, 'x': 4, 'y': 7, 'z': -2}\nprint(bellman_ford(V, E + [('z', 't', 1)], 's'))   # → None  (t→z→t 합 -3)\nE2 = [('A','B',1), ('A','C',2), ('C','B',-2), ('B','D',1)]\nprint(dijkstra('ABCD', E2, 'A'))       # → {'A': 0, 'B': 1, 'C': 2, 'D': 2}  (틀림)\nprint(bellman_ford('ABCD', E2, 'A'))   # → {'A': 0, 'B': 0, 'C': 2, 'D': 1}\nrandom.seed(1)\nfor _ in range(300):                   # 비음수 무작위 그래프에서 두 알고리즘 비교\n    n = random.randint(2, 12); Vs = list(range(n))\n    Es = [(*random.sample(Vs, 2), random.randint(0, 9)) for _ in range(3 * n)]\n    assert dijkstra(Vs, Es, 0) == bellman_ford(Vs, Es, 0)\nprint('무작위 300건 일치')             # → 무작위 300건 일치\n~~~\n\n## 4. 특수 구조 변형\n- DAG: 위상 정렬 후 한 번씩 이완하면 O(V+E)이다. 부호를 뒤집은 최장경로가 프로젝트 일정의 임계 경로(CPM)다.\n- 0-1 BFS: 0 간선은 덱 앞에, 1 간선은 뒤에 넣는다. 격자에서 \"벽 부수기 횟수 최소\" 같은 문제에 쓴다.\n- SPFA: 값이 바뀐 정점만 큐에 넣는 벨만-포드다. 평균은 빠르지만 최악 O(VE)를 공격 입력으로 만들 수 있어 실시간 서비스에는 위험하다.\n- 차익 거래 탐지: 환율 r을 가중치 −log r로 바꾸면 곱이 1을 넘는 순환이 음수 사이클이 된다.\n\n~~~python\nimport random\nfrom collections import deque\nINF = float('inf'); random.seed(2)\ndef dag_sp(n, adj, s):                   # 정점 번호 = 위상 순서라고 가정\n    d = [INF] * n; d[s] = 0\n    for u in range(n):\n        for v, w in adj[u]:\n            if d[u] + w < d[v]: d[v] = d[u] + w\n    return d\ndef zero_one_bfs(n, adj, s):\n    d = [INF] * n; d[s] = 0; dq = deque([s])\n    while dq:\n        u = dq.popleft()\n        for v, w in adj[u]:\n            if d[u] + w < d[v]:\n                d[v] = d[u] + w\n                dq.appendleft(v) if w == 0 else dq.append(v)   # 0은 앞, 1은 뒤\n    return d\ndef bellman_ford(n, adj, s):             # 검증용 기준\n    d = [INF] * n; d[s] = 0\n    for _ in range(n - 1):\n        for u in range(n):\n            for v, w in adj[u]: d[v] = min(d[v], d[u] + w)\n    return d\ndef rand_adj(n, lo, hi, dag):\n    adj = [[] for _ in range(n)]\n    for _ in range(3 * n):\n        u, v = sorted(random.sample(range(n), 2)) if dag else random.sample(range(n), 2)\n        adj[u].append((v, random.randint(lo, hi)))\n    return adj\nfor _ in range(300):\n    n = random.randint(2, 15)\n    a = rand_adj(n, -9, 9, dag=True);  assert dag_sp(n, a, 0) == bellman_ford(n, a, 0)\n    a = rand_adj(n, 0, 1, dag=False);  assert zero_one_bfs(n, a, 0) == bellman_ford(n, a, 0)\nprint('무작위 300건×2 통과')            # → 무작위 300건×2 통과\njobs = {0: [(1, 3), (2, 2)], 1: [(3, 4)], 2: [(3, 6)], 3: []}   # (다음 작업, 소요 시간)\nneg = [[(v, -w) for v, w in jobs[u]] for u in range(4)]          # 부호 반전 → 최장경로\nprint('임계 경로 길이', -min(dag_sp(4, neg, 0)))                  # → 임계 경로 길이 8\n~~~\n\n## 5. 실무 연결\n- OSPF·IS-IS(링크 상태): 토폴로지 전체를 플러딩하고 각 라우터가 다익스트라(SPF)를 돌린다. 링크가 바뀔 때 전체를 다시 계산하지 않도록 부분 SPF·증분 SPF를 쓴다.\n- RIP(거리 벡터): 분산 벨만-포드다. 무한대=16으로 무한 카운팅의 피해를 한정한다. BGP는 경로 전체를 싣는 경로 벡터로 루프를 막는다(모든 쌍 최단경로 노트 참조).\n- 빌드·워크플로 DAG(Airflow, CI 파이프라인)의 임계 경로가 전체 소요 시간의 하한이다. 병렬화의 효과를 미리 볼 수 있다.\n\n## 6. 최신 동향\n- Duan·Mao·Mao·Shu·Yin, \"Breaking the Sorting Barrier for Directed Single-Source Shortest Paths\"(arXiv 2025.4, STOC 2025 최우수 논문상): 방향 그래프, 비음수 실수 가중치, 비교-덧셈 모델에서 결정론적 O(m log^(2/3) n). 희소 그래프에서 다익스트라의 O(m+n log n)을 처음 넘었다. 다익스트라와 벨만-포드를 섞어 거리 순 정렬 없이 프런티어 크기를 재귀적으로 줄인다.\n- Haeupler·Hladík·Rozhoň·Tarjan·Tětek, \"Universal Optimality of Dijkstra via Beyond-Worst-Case Heaps\"(FOCS 2024 최우수 논문 표창): working-set 성질을 갖는 힙을 쓰면, 정점을 거리 순으로 내놓는 문제에서 다익스트라가 모든 그래프 구조에 대해 최적이다.\n- 음수 가중치: 정수 가중치는 Bernstein·Nanongkai·Wulff-Nilsen(arXiv 2022)이 O(m log⁸ n log W)인 거의 선형 시간을 냈다. 실수 가중치는 Fineman(arXiv 2023)의 Õ(mn^(8/9))에 이어 Huang·Jin·Quanrud가 Õ(mn^(4/5))를 냈고 둘 다 무작위 알고리즘이다.\n- 실무 판단: 모두 이론적 돌파이고 상수·구현 복잡도가 크다. 운영 시스템의 기본값은 여전히 이진 힙 다익스트라다.\n\n> 기술사 포인트: \"이완 + 이완 순서\"라는 하나의 틀로 세 알고리즘을 묶고, 다익스트라는 비음수 가정이 들어가는 귀류법, 벨만-포드는 V-1 라운드 근거와 음수 사이클 판정을 쓴다. 거리 테이블 추적표를 반드시 그리고 OSPF(SPF)·RIP(거리 벡터)로 실무를 연결한다.",
 "sum": "모든 SSSP 알고리즘은 이완을 어떤 순서로 하느냐의 차이다. 다익스트라는 비음수 가중치에서 거리 순 탐욕으로 O((V+E) log V), 벨만-포드는 음수 간선을 허용하며 V-1 라운드 O(VE)에 V번째 라운드로 음수 사이클을 탐지하고, DAG는 위상 순서로 O(V+E)이다. 2025년 Duan 등은 거리 값만 필요할 때 정렬을 피해 희소 그래프에서 다익스트라를 넘는 결정론적 알고리즘을 보였다.",
 "essay": {
  "q": "단일 출발 최단경로 문제에 대하여 가. 이완 연산과 다익스트라 알고리즘의 정당성 및 음수 간선에서 실패하는 이유 나. 벨만-포드 알고리즘의 동작 과정(거리 테이블)과 음수 사이클 탐지 다. 두 알고리즘의 비교와 라우팅 프로토콜(OSPF, RIP) 적용",
  "intro": "최단경로는 네트워크 라우팅·지도·일정 계획의 핵심 문제이고, 가중치 조건(비음수, 음수, DAG)에 따라 최적 알고리즘이 달라진다.",
  "body": [
   "이완 정의와 상한·경로 이완 성질, 알고리즘 차이는 이완 순서라는 관점",
   "다익스트라: 거리 순 확정, 귀류법 정당성, 비음수 가정, 힙별 복잡도 O(V²)·O((V+E) log V)·O(E+V log V), 음수 간선 반례",
   "벨만-포드: V-1 라운드 근거, 라운드별 거리 테이블, V번째 라운드 음수 사이클 탐지, O(VE), 조기 종료·SPFA",
   "비교표(조건·시간·탐지 능력·분산 구현)와 OSPF=링크 상태+SPF, RIP=분산 벨만-포드+무한 카운팅 대책",
   "최신 동향: 2025 정렬 장벽 돌파(O(m log^(2/3) n)), 2024 다익스트라 보편적 최적성"
  ],
  "concl": "실무 기본값은 이진 힙 다익스트라이고, 음수 가중치나 분산 환경이면 벨만-포드 계열을 쓴다. 이론의 최신 개선은 상수가 커서 아직 적용 사례가 제한적이다.",
  "kw": [
   "이완",
   "다익스트라",
   "귀류법",
   "비음수",
   "벨만-포드",
   "V-1",
   "음수 사이클",
   "OSPF",
   "RIP"
  ]
 },
 "rel": [
  "ap-apsp",
  "ap-graph",
  "dt-greedy"
 ]
},
{
 "id": "ap-apsp",
 "s": "ap",
 "area": "최단경로·흐름",
 "title": "모든 쌍 최단경로와 대규모 경로 탐색",
 "kw": [
  "플로이드-워셜",
  "존슨 알고리즘",
  "재가중",
  "경로 복원",
  "전이 폐쇄",
  "양방향 다익스트라",
  "ALT·A*",
  "Contraction Hierarchies"
 ],
 "cues": [
  [
   "플로이드-워셜의 DP 상태·점화식과 Θ(V³)의 근거, k 루프가 가장 바깥이어야 하는 이유는?",
   "D_k[i][j]는 중간 정점을 {1..k}로만 제한한 i→j 최단 거리이고 D_k[i][j]=min(D_(k-1)[i][j], D_(k-1)[i][k]+D_(k-1)[k][j])이다. 상태 V²개를 V단계 갱신하고 전이는 O(1)이라 Θ(V³)이다. k단계에서 k행·k열은 바뀌지 않으므로 행렬 하나로 제자리 갱신(O(V²) 공간)이 된다. k를 안쪽에 두면 아직 확정되지 않은 값을 써서 틀린다."
  ],
  [
   "플로이드-워셜에서 음수 간선·음수 사이클은 어떻게 처리하고 경로는 어떻게 복원하는가?",
   "음수 간선은 허용된다. 종료 후 대각 원소 D[i][i]<0이면 i를 지나는 음수 사이클이 있다. 경로 복원은 next[i][j](i에서 첫 걸음)를 두고 갱신할 때 next[i][j]=next[i][k]로 바꾼 뒤 i에서 j까지 next를 따라가면 된다. 추가 공간 O(V²), 복원 시간은 경로 길이에 비례한다."
  ],
  [
   "존슨 알고리즘의 절차와 재가중이 최단경로를 보존하는 이유는?",
   "① 가상 정점 q에서 모든 정점으로 가중치 0 간선을 추가 ② 벨만-포드로 h(v)=δ(q,v)를 구함(음수 사이클이면 중단) ③ ŵ(u,v)=w(u,v)+h(u)−h(v)로 재가중. 삼각 부등식 h(v)≤h(u)+w에서 ŵ≥0이다. 경로 비용은 ŵ(p)=w(p)+h(s)−h(t)로 끝점에만 의존하므로 최단경로의 순위가 그대로 보존된다. ④ 정점마다 다익스트라를 돌린다. 전체 O(VE+V² log V)이고 희소 그래프에서 V³보다 낫다."
  ],
  [
   "전이 폐쇄(워셜 알고리즘)는 플로이드-워셜과 어떤 관계인가?",
   "같은 3중 루프에서 반환(semiring)만 (min,+)에서 (OR,AND)로 바꾼 것이다: R[i][j] |= R[i][k] & R[k][j]. 도달 가능성 행렬을 Θ(V³)에 구하고, 행을 비트셋으로 두면 O(V³/w)(w=워드 크기)이다. 의존성 분석, 권한 상속(역할 계층), 데드락 가능성 분석에 쓴다."
  ],
  [
   "양방향 다익스트라와 A*·ALT는 탐색 공간을 어떻게 줄이는가?",
   "양방향: s와 t에서 동시에 탐색하고 두 큐의 최솟값 합이 지금까지 찾은 최선 경로 이상이면 멈춘다. 반경 r인 원 하나 대신 r/2 원 두 개를 탐색하므로 평면에서 대략 절반으로 준다. A*: f=g+h로 목표 방향을 우선하며, h가 허용적·일관적이면 최적이다. ALT: 랜드마크 L까지의 전처리 거리와 삼각 부등식으로 h(v)=max_L |d(L,t)−d(L,v)|를 만든다."
  ],
  [
   "Contraction Hierarchies(CH)의 원리와 장단점은?",
   "전처리에서 정점을 중요도 순으로 하나씩 축약하고, 그 정점을 거치는 최단경로를 지키도록 지름길(shortcut) 간선을 추가한다. 질의는 중요도가 올라가는 간선만 따라 양방향 다익스트라를 하므로 전체 그래프에 비해 아주 적은 정점만 확정한다. 질의는 매우 빠르지만 전처리가 필요하고, 실시간 교통처럼 가중치가 자주 바뀌면 재계산 비용이 생긴다. 그래서 CCH·MLD 같은 변형을 쓴다."
  ],
  [
   "BGP 경로 벡터는 거리 벡터의 어떤 문제를 해결하며 최단경로와 무엇이 다른가?",
   "AS 단위로 AS_PATH(거쳐 온 AS 목록 전체)를 광고하고, 자기 AS 번호가 들어 있으면 버려서 루프와 무한 카운팅을 막는다. 경로 선택은 최단보다 정책(LOCAL_PREF, AS_PATH 길이, MED 등)이 우선이다. 그래서 최단경로 문제가 아니라 정책 라우팅이다."
  ]
 ],
 "notes": "## 1. 정의와 선택 기준\n- 모든 쌍 최단경로(APSP): 모든 (i, j)의 δ(i,j)를 V×V 행렬로 구한다. 출력만 V²이므로 Ω(V²)는 피할 수 없다.\n\n| 방법 | 시간 | 음수 간선 | 적합한 경우 |\n|---|---|---|---|\n| V번 다익스트라(이진 힙) | O(V(V+E) log V) | 불가 | 희소·비음수 |\n| V번 벨만-포드 | O(V²E) | 가능 | 거의 쓰지 않음 |\n| 플로이드-워셜 | Θ(V³), 공간 O(V²) | 가능(사이클 탐지) | 밀집, V ≤ 수천, 구현 단순 |\n| 존슨 | O(VE + V² log V) | 가능 | 희소 + 음수 간선 |\n| (min,+) 행렬 거듭제곱 | O(V³ log V) | 가능 | 이론·간선 수 제한 경로 |\n\n- 이론적으로는 Williams(2014)가 V³/2^Ω(√log V)로 다항 로그보다 큰 인수만큼 개선했다. 진짜 V^(3−ε)인 알고리즘이 있는지는 미해결이다(APSP 가설).\n\n## 2. 플로이드-워셜: 경유 정점을 하나씩 허용하는 DP\n- D_k = \"중간 정점을 0..k−1로 제한한 거리\"를 한 단계씩 늘린다. 아래는 4정점 그래프의 D0~D4와 경로 복원이다.\n\n~~~python\nINF = float('inf')\nW = [[0, 3, INF, 7],\n     [8, 0, 2, INF],\n     [5, INF, 0, 1],\n     [2, INF, INF, 0]]\nn = len(W); D = [r[:] for r in W]\nnxt = [[j if W[i][j] < INF and i != j else None for j in range(n)] for i in range(n)]\nshow = lambda D: ' '.join('[' + ','.join('∞' if x == INF else str(x) for x in r) + ']' for r in D)\nprint('D0:', show(D))\nfor k in range(n):                       # 경유 허용 정점에 k 추가\n    for i in range(n):\n        for j in range(n):\n            if D[i][k] + D[k][j] < D[i][j]:\n                D[i][j] = D[i][k] + D[k][j]\n                nxt[i][j] = nxt[i][k]    # i→j 첫 걸음 = i→k 첫 걸음\n    print(f'D{k+1}:', show(D))\n# D0: [0,3,∞,7] [8,0,2,∞] [5,∞,0,1] [2,∞,∞,0]\n# D1: [0,3,∞,7] [8,0,2,15] [5,8,0,1] [2,5,∞,0]\n# D2: [0,3,5,7] [8,0,2,15] [5,8,0,1] [2,5,7,0]\n# D3: [0,3,5,6] [7,0,2,3] [5,8,0,1] [2,5,7,0]\n# D4: [0,3,5,6] [5,0,2,3] [3,6,0,1] [2,5,7,0]\ndef path(i, j):\n    p = [i]\n    while i != j:\n        i = nxt[i][j]; p.append(i)\n    return p\nprint(path(1, 0), D[1][0])                       # → [1, 2, 3, 0] 5\nprint('음수 사이클:', any(D[i][i] < 0 for i in range(n)))   # → 음수 사이클: False\n~~~\n\n- 읽는 법: D1에서 1→3이 ∞에서 15(1→0→3)가 되고, D3에서 1→2→3=3으로 다시 줄며, D4에서 1→0이 8에서 5(1→2→3→0)가 된다.\n- 전이 폐쇄: 같은 루프에서 (min,+) 대신 (OR,AND)를 쓰면 워셜 알고리즘이다.\n\n## 3. 존슨: 포텐셜로 음수 간선 없애기\n- h(v)=δ(q,v)를 포텐셜로 쓰면 ŵ(u,v)=w+h(u)−h(v)≥0이다. 어떤 s→t 경로든 비용이 같은 상수 h(s)−h(t)만큼 바뀌므로 최단경로가 보존된다. 이 아이디어는 A*의 일관적 휴리스틱, 최소 비용 유량의 포텐셜과 같다.\n\n~~~python\nimport heapq, random\nINF = float('inf')\ndef bellman_ford(n, E, s):\n    d = [INF] * n; d[s] = 0\n    for _ in range(n - 1):\n        for u, v, w in E:\n            if d[u] + w < d[v]: d[v] = d[u] + w\n    return None if any(d[u] + w < d[v] for u, v, w in E) else d\n\ndef johnson(n, E):\n    h = bellman_ford(n + 1, E + [(n, v, 0) for v in range(n)], n)   # 가상 정점 n\n    if h is None: return None\n    adj = [[] for _ in range(n)]\n    for u, v, w in E:\n        assert w + h[u] - h[v] >= 0                 # 재가중 후 비음수\n        adj[u].append((v, w + h[u] - h[v]))\n    out = []\n    for s in range(n):                              # 정점마다 다익스트라\n        d = [INF] * n; d[s] = 0; pq = [(0, s)]\n        while pq:\n            du, u = heapq.heappop(pq)\n            if du > d[u]: continue\n            for v, w in adj[u]:\n                if du + w < d[v]: d[v] = du + w; heapq.heappush(pq, (d[v], v))\n        out.append([d[t] - h[s] + h[t] if d[t] < INF else INF for t in range(n)])\n    return out\n\ndef floyd(n, E):\n    D = [[0 if i == j else INF for j in range(n)] for i in range(n)]\n    for u, v, w in E: D[u][v] = min(D[u][v], w)\n    for k in range(n):\n        for i in range(n):\n            for j in range(n): D[i][j] = min(D[i][j], D[i][k] + D[k][j])\n    return D\n\nE = [(0, 1, -2), (1, 2, 3), (0, 2, 4), (2, 3, -1), (3, 1, 5)]\nprint(johnson(4, E)[0])            # → [0, -2, 1, 0]\nrandom.seed(3); same = neg = 0\nfor _ in range(200):\n    n = random.randint(2, 12)\n    E = [(*random.sample(range(n), 2), random.randint(-2, 12)) for _ in range(3 * n)]\n    J, F = johnson(n, E), floyd(n, E)\n    if J is None: neg += 1; assert any(F[i][i] < 0 for i in range(n))\n    else: same += 1; assert J == F\nprint(same + neg, '건 모두 플로이드와 일치')   # → 200 건 모두 플로이드와 일치\n~~~\n\n## 4. 대규모 경로 탐색: 한 쌍을 빨리\n- 지도처럼 정점이 수천만 개이면 APSP 행렬(V²)은 저장조차 못 한다. 그래서 \"전처리 + 빠른 한 쌍 질의\"로 바꾼다.\n- 아래는 60×60 격자(가중치 1~5)에서 같은 한 쌍 질의를 세 방식으로 풀고 확정한 정점 수를 비교한다.\n\n~~~python\nimport heapq, random\nrandom.seed(1); N = 60; W = {}\nfor r in range(N):\n    for c in range(N):\n        for q in ((r + 1, c), (r, c + 1)):\n            if q[0] < N and q[1] < N: W[(r, c), q] = W[q, (r, c)] = random.randint(1, 5)\ndef nbrs(p):\n    r, c = p\n    for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n        if (p, q) in W: yield q, W[p, q]\n\ndef search(s, t, h=lambda p: 0):              # h=0이면 다익스트라, 아니면 A*\n    g, pq, done = {s: 0}, [(h(s), s)], set()\n    while pq:\n        _, u = heapq.heappop(pq)\n        if u in done: continue\n        done.add(u)\n        if u == t: return g[t], len(done)\n        for v, w in nbrs(u):\n            if g[u] + w < g.get(v, 1e18): g[v] = g[u] + w; heapq.heappush(pq, (g[v] + h(v), v))\n\ndef bidirectional(s, t):\n    g, pq, done, best = [{s: 0}, {t: 0}], [[(0, s)], [(0, t)]], [set(), set()], 1e18\n    while pq[0] and pq[1]:\n        if pq[0][0][0] + pq[1][0][0] >= best: break    # 종료 조건\n        k = 0 if pq[0][0][0] <= pq[1][0][0] else 1      # 작은 쪽 확장\n        d, u = heapq.heappop(pq[k])\n        if u in done[k]: continue\n        done[k].add(u)\n        for v, w in nbrs(u):\n            if d + w < g[k].get(v, 1e18): g[k][v] = d + w; heapq.heappush(pq[k], (d + w, v))\n            if v in g[1 - k]: best = min(best, d + w + g[1 - k][v])\n    return best, len(done[0]) + len(done[1])\n\ns, t = (5, 5), (50, 40)\nh = lambda p: abs(p[0] - t[0]) + abs(p[1] - t[1])   # 최소 가중치 1 → 허용적·일관적\n(d1, n1), (d2, n2), (d3, n3) = search(s, t), bidirectional(s, t), search(s, t, h)\nassert d1 == d2 == d3\nprint(d1, '| 확정 정점: 다익스트라', n1, '양방향', n2, 'A*', n3)\n# → 134 | 확정 정점: 다익스트라 3090 양방향 2510 A* 2112\n~~~\n\n- 격자는 휴리스틱이 느슨해 감소 폭이 작다. 실제 도로망에서는 ALT·CH가 확정 정점 수를 자릿수 단위로 줄인다.\n\n| 기법 | 전처리 | 질의 원리 | 특징 |\n|---|---|---|---|\n| 양방향 다익스트라 | 없음 | 양끝 탐색, top_s+top_t ≥ best면 종료 | 탐색 영역 약 절반 |\n| A* | 없음 | f=g+h, 허용적 h(직선거리/최고속도) | 목표 방향 탐색 |\n| ALT | 랜드마크별 SSSP | 삼각 부등식 하한으로 A* | 일반 그래프에서도 h 생성 |\n| Contraction Hierarchies | 정점 축약 + 지름길 | 중요도 상향 양방향 탐색 | 질의 매우 빠름, 가중치 변경에 약함 |\n| MLD·CCH | 다단계 분할 | 셀 경계 그래프에서 탐색 | 실시간 교통 가중치 갱신에 유리 |\n\n## 5. 실무 연결\n- 지도·내비게이션: 오픈소스 라우팅 엔진 OSRM은 CH와 MLD를 모두 지원한다. 배송 경로 최적화(VRP)는 먼저 거점 간 거리 행렬(소규모 APSP)을 만든 뒤 그 위에서 근사 알고리즘을 돌린다.\n- 인터넷: AS 내부는 OSPF·IS-IS(다익스트라), AS 사이는 BGP 경로 벡터(정책 우선)를 쓴다.\n- 플랫폼: 마이크로서비스 호출 그래프에서 전이 폐쇄로 장애 영향 범위(blast radius)를 계산하고, 지연 행렬로 리전·존 배치를 정한다.\n\n> 기술사 포인트: 플로이드-워셜은 \"D_k = 중간 정점 {1..k} 제한\"이라는 상태 정의와 D0→Dn 표 변화를 반드시 그린다. 존슨은 재가중 식과 \"경로 비용이 끝점에만 의존\"한다는 보존 증명이 득점 포인트다. 대규모는 APSP를 포기하고 전처리 기반 한 쌍 질의(CH)로 전환한다는 견해로 마무리한다.",
 "sum": "플로이드-워셜은 중간 정점 집합을 하나씩 늘리는 DP로 Θ(V³)에 음수 간선까지 처리하고 대각 원소로 음수 사이클을 찾는다. 존슨은 벨만-포드 포텐셜로 재가중해 음수 간선을 없앤 뒤 V번 다익스트라로 희소 그래프에서 O(VE+V² log V)를 얻는다. 지도처럼 큰 그래프는 APSP 대신 양방향 탐색·A*·ALT·Contraction Hierarchies 같은 전처리 기반 한 쌍 질의를 쓴다.",
 "essay": {
  "q": "모든 쌍 최단경로 문제에 대하여 가. 플로이드-워셜 알고리즘의 동적계획법 해석과 거리 행렬 변화 과정 나. 존슨 알고리즘의 재가중 원리와 정당성 다. 대규모 도로망에서의 경로 탐색 기법(양방향 탐색, A*, Contraction Hierarchies) 비교",
  "intro": "APSP는 출력만 V²이라 그래프 규모에 따라 정확한 행렬 계산과 전처리 기반 질의 사이에서 전략을 골라야 한다.",
  "body": [
   "플로이드-워셜: 상태 D_k[i][j], 점화식, k 루프 순서, Θ(V³)·O(V²) 공간, D0~Dn 추적표, next 행렬 경로 복원, 대각 음수 사이클 탐지",
   "존슨: 가상 정점 q, 벨만-포드 포텐셜 h, ŵ=w+h(u)−h(v)≥0 증명, 경로 비용 보존, O(VE+V² log V)",
   "알고리즘 선택표: V번 다익스트라·플로이드·존슨·행렬 거듭제곱, 밀집/희소·음수 여부",
   "대규모: 양방향 다익스트라 종료 조건, A*/ALT 허용적 휴리스틱, CH 축약·지름길, MLD·CCH와 동적 가중치"
  ],
  "concl": "밀집·소규모는 플로이드-워셜, 희소·음수 간선은 존슨, 대륙 규모 도로망은 APSP를 버리고 CH 같은 전처리 질의를 쓰는 것이 실무 정답이다.",
  "kw": [
   "플로이드-워셜",
   "동적계획법",
   "Θ(V³)",
   "경로 복원",
   "존슨",
   "재가중",
   "포텐셜",
   "양방향",
   "Contraction Hierarchies"
  ]
 },
 "rel": [
  "ap-sssp",
  "dt-dp",
  "dt-heuristic-search"
 ]
},
{
 "id": "ap-flow",
 "s": "ap",
 "area": "최단경로·흐름",
 "title": "네트워크 흐름과 이분 매칭",
 "kw": [
  "잔여 그래프",
  "포드-풀커슨",
  "에드먼즈-카프",
  "최대 유량 최소 컷",
  "디닉",
  "호프크로프트-카프",
  "헝가리안",
  "최소 비용 유량"
 ],
 "cues": [
  [
   "유량 네트워크의 두 제약과 잔여 그래프의 역간선이 필요한 이유는?",
   "① 용량 제약 0≤f(u,v)≤c(u,v) ② 유량 보존: s·t를 뺀 정점은 들어온 양=나간 양. 잔여 용량은 정방향 c−f, 역방향 f이다. 역간선은 이미 보낸 흐름을 취소·재배치하게 해 준다. 역간선이 없으면 처음 고른 경로에 갇혀 탐욕이 최적을 놓친다."
  ],
  [
   "최대 유량 최소 컷 정리의 세 동치 조건과 증명 개요는?",
   "① f가 최대 유량 ② 잔여 그래프에 증가 경로가 없음 ③ 어떤 컷 (S,T)에 대해 |f|=c(S,T). 모든 컷에 대해 |f|≤c(S,T)이고(약쌍대성), 증가 경로가 없으면 S=잔여 그래프에서 s가 닿는 집합으로 두었을 때 S→T 간선은 포화, T→S 간선은 0이라 등호가 된다. LP 강쌍대성의 특수한 경우이고, 최소 컷은 이 S로 바로 읽는다."
  ],
  [
   "포드-풀커슨과 에드먼즈-카프의 복잡도 차이와 이유는?",
   "포드-풀커슨은 아무 증가 경로나 쓰므로 정수 용량에서 O(E·|f*|)인 의사다항 시간이고, 무리수 용량에서는 끝나지 않을 수 있다. 에드먼즈-카프는 BFS로 간선 수가 가장 적은 증가 경로를 고른다. 그러면 s에서의 잔여 거리가 줄지 않고, 각 간선이 병목이 되는 횟수가 O(V)라서 증가가 O(VE)회, 전체 O(VE²)이다."
  ],
  [
   "디닉 알고리즘의 원리와 복잡도는?",
   "BFS로 레벨 그래프를 만들고, 레벨이 하나씩 오르는 간선만으로 DFS 블로킹 플로를 보낸다(간선 포인터로 막힌 간선은 다시 보지 않음). 단계마다 s-t 거리가 늘어 단계는 V−1 이하이고, 단계당 O(VE)이므로 O(V²E)이다. 단위 용량 그래프는 O(E·min(V^(2/3), √E)), 단위 용량 이분 그래프는 O(E√V)로 호프크로프트-카프와 같다."
  ],
  [
   "이분 매칭을 최대 유량으로 환원하는 방법과 호프크로프트-카프의 핵심은?",
   "s→왼쪽, 왼쪽→오른쪽, 오른쪽→t 간선을 모두 용량 1로 둔다. 정수 용량이면 정수 최대 유량이 있으므로(정수성 정리) 최대 유량=최대 매칭이다. 호프크로프트-카프는 단계마다 최단 증가 경로를 정점이 겹치지 않게 최대한 모아 한꺼번에 증가시킨다. √V 단계 뒤 남은 증가 경로는 √V개 이하라 O(E√V)이다. 쾨니그 정리: 이분 그래프의 최대 매칭 크기=최소 정점 덮개 크기."
  ],
  [
   "할당 문제에서 헝가리안 알고리즘과 최소 비용 유량은 어떤 관계인가?",
   "할당 문제는 n×n 비용 행렬의 최소 비용 완전 매칭이다. 헝가리안은 쌍대 변수(포텐셜) u_i+v_j≤c_ij를 유지하며 등호 간선(동등 부분그래프)에서 증가 경로를 찾아 O(n³)에 푼다. 최소 비용 유량의 연속 최단 경로(SSP)를 이분 그래프에 적용한 것과 같다. 잔여 그래프의 음수 비용 역간선은 벨만-포드나, 존슨식 포텐셜 재가중 + 다익스트라로 처리한다."
  ],
  [
   "네트워크 흐름의 대표 응용은?",
   "① 작업·인력 배정(이분 매칭·할당) ② 이미지 분할: 전경/배경 에너지를 s-t 최소 컷으로 최소화(그래프 컷) ③ 프로젝트 선택·최대 폐포: 이익·비용을 컷으로 모델링 ④ 네트워크 신뢰성: 멩거 정리로 간선 서로소 경로 수=최소 간선 컷 ⑤ 클러스터 스케줄링: Quincy(SOSP 2009)·Firmament(OSDI 2016)는 작업 배치를 최소 비용 유량으로 푼다."
  ]
 ],
 "notes": "## 1. 정의: 유량 네트워크와 컷\n- 방향 그래프 G, 용량 c(u,v)≥0, 출발 s, 도착 t. 유량 f는 용량 제약과 유량 보존을 지키고, 값 |f|는 s에서 나가는 순유량이다.\n- 잔여 그래프 G_f: 정방향 잔여 c−f, 역방향 잔여 f. 증가 경로는 G_f의 s→t 경로이고, 그 경로의 최소 잔여 용량(병목)만큼 흐름을 늘린다.\n- 컷 (S,T): s∈S, t∈T인 분할. 용량 c(S,T)는 S→T 간선 용량의 합이다(T→S는 세지 않음).\n\n## 2. 최대 유량 최소 컷 정리\n- 약쌍대성: 어떤 유량이든 컷을 건너야 하므로 |f| ≤ c(S,T).\n- 증가 경로가 없으면 S={G_f에서 s가 닿는 정점}으로 둔다. S→T 간선은 포화(잔여 0), T→S 간선은 흐름 0이므로 |f|=c(S,T)이다. 따라서 그 순간 f는 최대이고 이 컷은 최소다.\n- 정수성 정리: 용량이 모두 정수이면 정수 최대 유량이 있다. 매칭·서로소 경로 문제를 유량으로 푸는 근거다.\n\n## 3. 알고리즘 계보\n\n| 알고리즘 | 증가 방식 | 시간 | 비고 |\n|---|---|---|---|\n| 포드-풀커슨 | 임의 증가 경로(DFS) | O(E·|f*|) | 의사다항, 무리수 용량 시 비종료 가능 |\n| 에드먼즈-카프 | BFS 최단 증가 경로 | O(VE²) | 구현 쉬움 |\n| 디닉 | 레벨 그래프 + 블로킹 플로 | O(V²E), 단위 이분 O(E√V) | 실무 대회·라이브러리 기본 |\n| 푸시-재레이블 | 프리플로 + 높이 함수 | 일반 O(V²E), FIFO O(V³) | 밀집 그래프에 강함 |\n| 호프크로프트-카프 | 최단 증가 경로 묶음 | O(E√V) | 이분 매칭 전용 |\n| 헝가리안 | 쌍대 포텐셜 + 증가 | O(n³) | 할당(가중 매칭) |\n| Chen 외 (2022) | 내부점·동적 자료구조 | m^(1+o(1)) | 이론적 거의 선형 |\n\n## 4. 에드먼즈-카프 추적과 최소 컷 읽기\n- CLRS의 6정점 네트워크다. 증가 경로마다 병목과 누적 유량을 찍고, 끝나면 잔여 그래프 도달 집합으로 최소 컷을 읽는다.\n\n~~~python\nfrom collections import deque, defaultdict\ncap, adj = defaultdict(int), defaultdict(set)\nfor u, v, c in [('s','v1',16), ('s','v2',13), ('v1','v3',12), ('v2','v1',4),\n                ('v2','v4',14), ('v3','v2',9), ('v3','t',20), ('v4','v3',7), ('v4','t',4)]:\n    cap[u, v] += c; adj[u].add(v); adj[v].add(u)    # 역방향 잔여 간선도 등록\norig = dict(cap)\n\ndef bfs(s):                                          # 잔여 그래프에서 간선 수 최단\n    par, q = {s: None}, deque([s])\n    while q:\n        u = q.popleft()\n        for v in sorted(adj[u]):\n            if v not in par and cap[u, v] > 0: par[v] = u; q.append(v)\n    return par\n\nflow = 0\nwhile 't' in (par := bfs('s')):\n    path, v = [], 't'\n    while v != 's': path.append((par[v], v)); v = par[v]\n    b = min(cap[e] for e in path)                    # 병목\n    for u, v in path: cap[u, v] -= b; cap[v, u] += b\n    flow += b\n    print('→'.join(['s'] + [v for _, v in path[::-1]]), f'+{b} 누적 {flow}')\n# s→v1→v3→t +12 누적 12\n# s→v2→v4→t +4 누적 16\n# s→v2→v4→v3→t +7 누적 23\nS = set(par)                                         # 마지막 BFS의 도달 집합\ncut = [(u, v, c) for (u, v), c in orig.items() if u in S and v not in S]\nprint(sorted(S))          # → ['s', 'v1', 'v2', 'v4']\nprint(cut, sum(c for *_, c in cut))\n# → [('v1', 'v3', 12), ('v4', 'v3', 7), ('v4', 't', 4)] 23\n~~~\n\n## 5. 디닉과 이분 매칭\n- 레벨 그래프에서 블로킹 플로를 보내면 다음 단계의 s-t 거리가 반드시 늘어난다. 단위 용량 이분 그래프에서는 단계 수가 O(√V)라 호프크로프트-카프와 같은 O(E√V)가 된다. 아래는 무작위 이분 그래프에서 DFS 증가 경로 매칭(쿤 알고리즘)과 결과를 비교하고 단계 수를 센다.\n\n~~~python\nimport random, sys\nfrom collections import deque\nsys.setrecursionlimit(10000); random.seed(5)\ndef dinic(n, edges, s, t):\n    g = [[] for _ in range(n)]                       # [to, cap, 역간선 위치]\n    for u, v, c in edges:\n        g[u].append([v, c, len(g[v])]); g[v].append([u, 0, len(g[u]) - 1])\n    flow = phases = 0\n    while True:\n        lv = [-1] * n; lv[s] = 0; q = deque([s])\n        while q:                                     # ① 레벨 그래프\n            u = q.popleft()\n            for v, c, _ in g[u]:\n                if c > 0 and lv[v] < 0: lv[v] = lv[u] + 1; q.append(v)\n        if lv[t] < 0: return flow, phases\n        phases += 1; it = [0] * n\n        def dfs(u, f):                               # ② 블로킹 플로\n            if u == t: return f\n            while it[u] < len(g[u]):\n                e = g[u][it[u]]\n                if e[1] > 0 and lv[e[0]] == lv[u] + 1:\n                    d = dfs(e[0], min(f, e[1]))\n                    if d: e[1] -= d; g[e[0]][e[2]][1] += d; return d\n                it[u] += 1                           # 막힌 간선은 다시 보지 않음\n            return 0\n        while (f := dfs(s, float('inf'))): flow += f\n\ndef kuhn(L, R, nb):\n    match = [-1] * R\n    def aug(u, seen):\n        for v in nb[u]:\n            if not seen[v]:\n                seen[v] = True\n                if match[v] < 0 or aug(match[v], seen): match[v] = u; return True\n        return False\n    return sum(aug(u, [False] * R) for u in range(L))\n\nfor L, R, k in [(5, 5, 2)] * 200 + [(400, 400, 3)]:\n    nb = [random.sample(range(R), k) for _ in range(L)]\n    s, t = L + R, L + R + 1\n    E = [(s, i, 1) for i in range(L)] + [(L + j, t, 1) for j in range(R)]\n    E += [(i, L + j, 1) for i in range(L) for j in nb[i]]\n    m, ph = dinic(L + R + 2, E, s, t)\n    assert m == kuhn(L, R, nb)\nprint(f'V={L+R+2}: 매칭 {m}, 단계 {ph}회 (2√V≈{2*(L+R+2)**0.5:.0f})')\n# → V=802: 매칭 373, 단계 4회 (2√V≈57)\n~~~\n\n## 6. 최소 비용 유량과 할당\n- 연속 최단 경로(SSP): 잔여 그래프에서 비용 최단 경로로 계속 증가시킨다. 역간선 비용이 −w라서 첫 단계는 벨만-포드이고, 이후는 존슨식 포텐셜 재가중 + 다익스트라로 O(F·E log V)이다(F=유량).\n- 헝가리안: 할당 문제 O(n³). 쌍대 변수가 곧 포텐셜이고, 등호 간선만으로 증가 경로를 찾는다.\n\n~~~python\nimport random, itertools\nrandom.seed(11); INF = float('inf')\ndef min_cost_flow(n, edges, s, t, need):\n    g = [[] for _ in range(n)]                       # [to, cap, cost, 역간선 위치]\n    for u, v, c, w in edges:\n        g[u].append([v, c, w, len(g[v])]); g[v].append([u, 0, -w, len(g[u]) - 1])\n    flow = cost = 0\n    while flow < need:\n        d = [INF] * n; d[s] = 0; pe = [None] * n\n        for _ in range(n - 1):                       # 역간선 비용이 음수 → 벨만-포드\n            for u in range(n):\n                for i, (v, c, w, _) in enumerate(g[u]):\n                    if c > 0 and d[u] + w < d[v]: d[v] = d[u] + w; pe[v] = (u, i)\n        if d[t] == INF: break\n        b, v = need - flow, t\n        while v != s: u, i = pe[v]; b = min(b, g[u][i][1]); v = u\n        v = t\n        while v != s: u, i = pe[v]; e = g[u][i]; e[1] -= b; g[v][e[3]][1] += b; v = u\n        flow += b; cost += b * d[t]\n    return flow, cost\n\ndef assign(C):                                       # 작업자 i → 작업 j\n    n = len(C); s, t = 2 * n, 2 * n + 1\n    E = [(s, i, 1, 0) for i in range(n)] + [(n + j, t, 1, 0) for j in range(n)]\n    E += [(i, n + j, 1, C[i][j]) for i in range(n) for j in range(n)]\n    return min_cost_flow(2 * n + 2, E, s, t, n)[1]\n\nprint(assign([[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]))   # → 13\nfor _ in range(200):\n    n = random.randint(1, 6); C = [[random.randint(0, 30) for _ in range(n)] for _ in range(n)]\n    assert assign(C) == min(sum(C[i][p[i]] for i in range(n)) for p in itertools.permutations(range(n)))\nprint('n! 전수 조사와 200건 일치')                   # → n! 전수 조사와 200건 일치\n~~~\n\n## 7. 실무 연결·최신 동향\n- 클러스터 스케줄러: Quincy(SOSP 2009)와 Firmament(OSDI 2016)는 작업→머신 배치를 최소 비용 유량으로 모델링해 데이터 지역성과 공정성을 함께 최적화했다. 쿠버네티스 기본 스케줄러는 파드 단위 필터·스코어 방식이라 전역 최적이 아니다.\n- 컴퓨터 비전의 그래프 컷 분할, 광고·추천의 용량 제약 배정, 네트워크 생존성(최소 컷=단일 장애점 집합) 분석에 쓴다.\n- Chen·Kyng·Liu·Peng·Probst Gutenberg·Sachdeva, \"Maximum Flow and Minimum-Cost Flow in Almost-Linear Time\"(arXiv 2022.3, FOCS 2022 최우수 논문상): 다항 크기 정수 용량·비용에서 최대 유량과 최소 비용 유량을 m^(1+o(1))에 정확히 푼다. 지금은 이론적 결과이고, 실무 라이브러리는 디닉·푸시-재레이블·네트워크 심플렉스를 쓴다.\n\n> 기술사 포인트: \"잔여 그래프 + 증가 경로 + 최대 유량 최소 컷\"을 한 그림으로 그리고, 증가 경로별 병목 추적표와 최소 컷 집합 S를 제시한다. 에드먼즈-카프 O(VE²) 유도(간선이 병목이 되는 횟수 O(V))와 이분 매칭 환원(정수성 정리)이 득점 포인트다.",
 "sum": "유량 네트워크는 용량 제약과 유량 보존을 지키며, 잔여 그래프의 증가 경로가 없을 때 최대 유량이 되고 그 값은 최소 컷 용량과 같다. 에드먼즈-카프는 BFS 최단 증가 경로로 O(VE²), 디닉은 레벨 그래프와 블로킹 플로로 O(V²E)이며 단위 용량 이분 매칭에서는 호프크로프트-카프와 같은 O(E√V)이다. 할당은 헝가리안 O(n³) 또는 최소 비용 유량으로 풀고, 2022년에는 거의 선형 시간 m^(1+o(1)) 알고리즘이 나왔다.",
 "essay": {
  "q": "네트워크 흐름에 대하여 가. 잔여 그래프와 최대 유량 최소 컷 정리 나. 에드먼즈-카프 알고리즘의 동작 과정과 시간 복잡도 다. 이분 매칭·할당 문제로의 응용(호프크로프트-카프, 헝가리안)과 실무 사례",
  "intro": "최대 유량은 배정·분할·스케줄링 문제를 하나의 틀로 푸는 범용 도구이고, 최대 유량 최소 컷 정리가 그 정확성의 근거다.",
  "body": [
   "정의: 용량 제약·유량 보존, 잔여 그래프와 역간선의 의미, 컷 용량",
   "최대 유량 최소 컷 정리: 세 동치 조건, 약쌍대성, 도달 집합 S로 컷 구성, 정수성 정리",
   "에드먼즈-카프: BFS 최단 증가 경로, 증가 경로별 병목 추적표, O(VE²) 유도, 포드-풀커슨 O(E|f*|)·디닉 O(V²E)와 비교",
   "응용: 이분 매칭 환원과 호프크로프트-카프 O(E√V), 헝가리안 O(n³)·최소 비용 유량, 그래프 컷 분할, 클러스터 스케줄러(Quincy·Firmament)"
  ],
  "concl": "모델링(무엇을 정점·간선·용량으로 둘지)이 알고리즘 선택보다 중요하며, 실무에서는 디닉이나 푸시-재레이블 구현을 기본으로 하고 거의 선형 시간 이론은 향후 동향으로 본다.",
  "kw": [
   "잔여 그래프",
   "증가 경로",
   "최소 컷",
   "에드먼즈-카프",
   "O(VE²)",
   "디닉",
   "이분 매칭",
   "호프크로프트-카프",
   "헝가리안"
  ]
 },
 "rel": [
  "ap-sssp",
  "ap-graph",
  "dt-approx"
 ]
}
);
