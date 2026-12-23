/* 알고리즘 코넬 노트 데이터 (ap5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ap-scheduling",
 "s": "ap",
 "area": "시스템·분산",
 "title": "스케줄링·캐시 교체 알고리즘",
 "kw": [
  "SJF·SRTF",
  "라운드 로빈",
  "MLFQ",
  "CFS·EEVDF",
  "RMS·EDF",
  "C-LOOK",
  "LRU·ARC·W-TinyLFU",
  "쿠버네티스 스케줄러"
 ],
 "cues": [
  [
   "SJF가 평균 대기 시간을 최소화하는 이유와 실무에서 그대로 못 쓰는 이유는?",
   "교환 논증: 짧은 작업을 앞에 두면 뒤에서 기다리는 작업 수 × 실행 시간의 합이 줄어 평균 대기 시간이 최소가 된다(동시 도착 시 비선점 최적, 선점형은 SRTF가 최적). 그러나 다음 CPU 버스트 길이를 미리 알 수 없어 지수 평균 τₙ₊₁ = α·tₙ + (1−α)·τₙ 로 추정해야 하고, 긴 작업이 기아에 빠질 수 있어 에이징이 필요하다."
  ],
  [
   "리눅스 CFS와 EEVDF의 차이는?",
   "CFS(2.6.23~)는 가중치로 보정한 가상 실행 시간(vruntime)이 가장 작은 태스크를 레드블랙 트리에서 O(log n)으로 고른다. EEVDF(리눅스 6.6부터 전환)는 공정 몫 대비 받은 양의 차이인 lag가 0 이상인(eligible) 태스크 중 가상 마감 시각(VD)이 가장 이른 태스크를 고른다. 슬라이스가 짧은 태스크는 VD가 앞당겨져 지연 시간에 민감한 작업을 우대할 수 있고, sched_setattr()로 슬라이스를 요청할 수 있다."
  ],
  [
   "RMS의 리우-레이랜드 경계와 EDF의 스케줄 가능 조건은?",
   "RMS(주기가 짧을수록 높은 고정 우선순위)는 U = ∑Cᵢ/Tᵢ ≤ n(2^(1/n) − 1)이면 스케줄 가능하며 n→∞에서 ln 2 ≈ 0.693이다. 이는 충분조건일 뿐이라 넘으면 응답 시간 분석으로 정확히 판정한다. EDF(동적 우선순위)는 단일 프로세서·마감=주기일 때 U ≤ 1이 필요충분조건이며 최적이다."
  ],
  [
   "디스크 스케줄링 SSTF·SCAN·C-LOOK을 비교하면?",
   "① SSTF: 가장 가까운 요청 우선, 탐색 거리는 짧지만 가장자리 요청 기아. ② SCAN(엘리베이터): 한 방향으로 끝까지 갔다 되돌아옴, 기아 없음, 가운데 실린더가 유리. ③ C-LOOK: 한 방향으로 마지막 요청까지만 가고 반대편 첫 요청으로 점프, 대기 시간 분산이 작다. SSD·NVMe에서는 탐색 시간이 없어 none·mq-deadline 같은 단순 스케줄러를 주로 쓴다."
  ],
  [
   "LRU·LFU·ARC·W-TinyLFU의 장단점은?",
   "LRU는 최근성만 봐서 한 번 읽는 스캔에 캐시가 오염된다. LFU는 빈도를 보지만 과거 인기 항목이 남는 문제로 에이징이 필요하다. ARC는 최근(T1)·빈도(T2) 두 목록과 유령 목록(B1·B2)으로 비율 p를 적응 조절한다(ZFS). W-TinyLFU(Caffeine)는 작은 윈도 LRU + 세그먼트 LRU 본체 + 4비트 Count-Min 스케치 빈도로 입장을 허가하고, 힐 클라이밍으로 윈도 크기를 조정해 OPT에 가까운 적중률을 낸다."
  ],
  [
   "쿠버네티스 스케줄러가 노드를 고르는 과정은?",
   "스케줄링 프레임워크의 확장 지점 순서: QueueSort → PreFilter → Filter(자원·테인트·어피니티로 불가 노드 제거) → (통과 노드가 없으면 PostFilter=선점) → PreScore → Score → NormalizeScore → Reserve → Permit, 이후 바인딩 사이클(PreBind → Bind → PostBind). 스케줄링 사이클은 직렬, 바인딩 사이클은 동시에 실행될 수 있다. NodeResourcesFit 점수 전략 기본값은 LeastAllocated(분산), MostAllocated는 빈 패킹이다."
  ]
 ],
 "notes": "## 1. 개념\n- 스케줄링 = 한정된 자원(CPU·디스크 헤드·캐시 슬롯·노드)을 경쟁하는 요청에 언제·누구에게 줄지 정하는 정책. 목표가 서로 충돌한다: 처리량, 평균 대기·응답 시간, 공정성, 마감 준수, 적중률.\n- 같은 문제가 계층마다 반복된다: CPU(프로세스) → 디스크(I/O 요청) → 메모리·캐시(교체) → 클러스터(파드 배치).\n## 2. CPU 스케줄링\n| 알고리즘 | 선점 | 선택 기준 | 장점 | 약점 |\n|---|---|---|---|---|\n| FCFS | X | 도착 순 | 단순 | 호위 효과(긴 작업 뒤 대기) |\n| SJF / SRTF | X / O | 남은 실행 시간 최소 | 평균 대기 최소(최적) | 버스트 예측 필요, 기아 |\n| RR | O | 시간 할당량 q 순환 | 응답성 | q 작으면 문맥 교환 비용, 크면 FCFS화 |\n| MLFQ | O | 우선순위 큐 + 강등·주기적 승격 | 사전 정보 없이 SJF 근사 | 파라미터 튜닝 |\n| CFS | O | 최소 vruntime(레드블랙 트리) | 가중 공정성 O(log n) | 지연 민감 작업 표현 약함 |\n| EEVDF | O | lag ≥ 0 중 가장 이른 가상 마감 | 공정성 + 지연 제어 | 최근 도입(6.6~) |\n- SJF 최적성(교환 논증): 인접한 두 작업이 긴 것 → 짧은 것 순이면 바꿨을 때 대기 합이 (긴 − 짧은) 만큼 줄어든다. 따라서 짧은 순 정렬이 최적.\n- EEVDF: lag = 받아야 할 몫 − 실제 받은 시간. lag ≥ 0인 태스크만 후보이고 그중 가상 마감(가상 적격 시각 + 슬라이스/가중치)이 가장 이른 것을 실행 → 짧은 슬라이스 요청 태스크가 빨리 돌아온다. 잠깐 잠들어 음수 lag를 초기화하는 꼼수는 지연 디큐로 막는다.\n\n~~~python\n# 프로세스: (이름, 도착, 실행시간)\nP = [('A', 0, 7), ('B', 2, 4), ('C', 4, 1), ('D', 5, 4)]\ndef fcfs(ps):\n    t, wait = 0, {}\n    for n, a, b in sorted(ps, key=lambda x: x[1]):\n        t = max(t, a); wait[n] = t - a; t += b\n    return wait\ndef sjf(ps):                      # 비선점 SJF\n    t, wait, left = 0, {}, sorted(ps, key=lambda x: x[1])\n    while left:\n        ready = [p for p in left if p[1] <= t] or [min(left, key=lambda x: x[1])]\n        n, a, b = min(ready, key=lambda x: (x[2], x[1]))\n        t = max(t, a); wait[n] = t - a; t += b; left.remove((n, a, b))\n    return wait\ndef rr(ps, q):\n    from collections import deque\n    ps = sorted(ps, key=lambda x: x[1]); rem = {n: b for n, a, b in ps}\n    arr = {n: a for n, a, b in ps}; done = {}; t = 0; i = 0; Q = deque()\n    while len(done) < len(ps):\n        while i < len(ps) and ps[i][1] <= t: Q.append(ps[i][0]); i += 1\n        if not Q: t = ps[i][1]; continue\n        n = Q.popleft(); run = min(q, rem[n]); t += run; rem[n] -= run\n        while i < len(ps) and ps[i][1] <= t: Q.append(ps[i][0]); i += 1\n        if rem[n]: Q.append(n)\n        else: done[n] = t\n    return {n: done[n] - arr[n] - b for n, a, b in ps}\nfor name, w in [('FCFS', fcfs(P)), ('SJF', sjf(P)), ('RR q=2', rr(P, 2))]:\n    print(f'{name:7}', w, '평균', sum(w.values()) / len(w))\n# → FCFS    {'A': 0, 'B': 5, 'C': 7, 'D': 7} 평균 4.75\n# → SJF     {'A': 0, 'C': 3, 'B': 6, 'D': 7} 평균 4.0\n# → RR q=2  {'A': 9, 'B': 3, 'C': 2, 'D': 6} 평균 5.0\n~~~\n\n## 3. 실시간 스케줄링\n- RMS(고정 우선순위, 주기 짧을수록 높음): U ≤ n(2^(1/n) − 1)이면 충분. 넘어도 응답 시간 분석 Rᵢ = Cᵢ + ∑ⱼ<ᵢ ⌈Rᵢ/Tⱼ⌉·Cⱼ 의 고정점이 Tᵢ 이하이면 가능.\n- EDF(동적 우선순위): U ≤ 1이면 필요충분. 리눅스 SCHED_DEADLINE은 EDF + CBS(대역폭 서버). 우선순위 역전은 우선순위 상속으로 막는다(화성 패스파인더 사례).\n\n~~~python\nimport math\ntasks = [(1, 4), (2, 6), (3, 12)]      # (C 실행시간, T 주기 = 마감)\nU = sum(c / t for c, t in tasks); n = len(tasks)\nprint(f'U={U:.3f}  RMS 경계={n * (2 ** (1 / n) - 1):.3f}  EDF 경계=1.0')   # → U=0.833  RMS 경계=0.780  EDF 경계=1.0\ndef rta(tasks):                        # 응답 시간 분석(정확한 검사)\n    ts = sorted(tasks, key=lambda x: x[1]); res = []\n    for i, (c, t) in enumerate(ts):\n        r = c\n        while True:\n            r2 = c + sum(math.ceil(r / tj) * cj for cj, tj in ts[:i])\n            if r2 == r or r2 > t: break\n            r = r2\n        res.append((t, r2, r2 <= t))\n    return res\nfor t, r, ok in rta(tasks):\n    print(f'T={t:2} R={r:2} 충족={ok}')\n# → T= 4 R= 1 충족=True\n# → T= 6 R= 3 충족=True\n# → T=12 R=10 충족=True   (경계 0.780을 넘어도 실제로는 스케줄 가능)\n~~~\n\n## 4. 디스크·캐시 교체\n- 디스크: SSTF(기아) → SCAN·C-SCAN → LOOK·C-LOOK(끝까지 가지 않음). SSD·NVMe는 탐색 시간이 없어 리눅스 blk-mq의 none·mq-deadline 등을 쓴다.\n- 캐시 교체의 기준선은 벨라디 OPT(가장 늦게 다시 쓰일 것 축출, 오프라인 최적). LRU는 스택 알고리즘이라 벨라디 이상 현상이 없지만 FIFO는 있다. CLOCK은 참조 비트로 LRU를 근사한다(리눅스 페이지 캐시는 active·inactive 목록, 6.1부터 Multi-Gen LRU 선택 가능).\n\n~~~python\nimport random\nfrom collections import OrderedDict, Counter\nrandom.seed(7)\nhot = list(range(100)); w = [1 / (i + 1) for i in hot]   # 핫 키 80% + 일회성 스캔 20%\ntrace, scan_id = [], 10_000\nfor _ in range(20_000):\n    if random.random() < 0.8: trace.append(random.choices(hot, w)[0])\n    else: trace.append(scan_id); scan_id += 1\nK = 20\ndef lru(tr, k):\n    c, hit = OrderedDict(), 0\n    for x in tr:\n        if x in c: hit += 1; c.move_to_end(x)\n        else:\n            if len(c) >= k: c.popitem(last=False)\n            c[x] = 1\n    return hit / len(tr)\ndef lfu(tr, k):                         # 전체 이력 빈도, 동점은 오래된 것\n    c, freq, hit = {}, Counter(), 0\n    for t, x in enumerate(tr):\n        freq[x] += 1\n        if x in c: hit += 1\n        else:\n            if len(c) >= k: del c[min(c, key=lambda y: (freq[y], c[y]))]\n            c[x] = t\n    return hit / len(tr)\ndef clock(tr, k):                       # 참조 비트 + 원형 포인터\n    slots, ref, pos, hand, hit = [None] * k, [0] * k, {}, 0, 0\n    for x in tr:\n        if x in pos: hit += 1; ref[pos[x]] = 1; continue\n        while ref[hand]: ref[hand] = 0; hand = (hand + 1) % k\n        if slots[hand] is not None: del pos[slots[hand]]\n        slots[hand], ref[hand], pos[x] = x, 1, hand\n        hand = (hand + 1) % k\n    return hit / len(tr)\ndef opt(tr, k):                         # 다음 사용 시점이 가장 먼 것 축출\n    nxt, last = [0] * len(tr), {}\n    for i in range(len(tr) - 1, -1, -1):\n        nxt[i] = last.get(tr[i], float('inf')); last[tr[i]] = i\n    c, hit = {}, 0\n    for i, x in enumerate(tr):\n        if x in c: hit += 1\n        elif len(c) >= k: del c[max(c, key=c.get)]\n        c[x] = nxt[i]\n    return hit / len(tr)\nfor f in (clock, lru, lfu, opt):\n    print(f'{f.__name__.upper():5} 적중률 {f(trace, K):.3f}')\n# → CLOCK 적중률 0.374\n# → LRU   적중률 0.396\n# → LFU   적중률 0.550\n# → OPT   적중률 0.609\n~~~\n- 해석: 스캔이 섞이면 LRU는 핫 키를 밀어낸다. 빈도를 보는 정책이 OPT에 가깝다. 이것이 ARC·W-TinyLFU가 최근성과 빈도를 함께 쓰는 이유다.\n\n## 5. 실무 연결·최신 동향\n- 쿠버네티스 kube-scheduler: Filter(NodeResourcesFit·TaintToleration·NodeAffinity 등) → Score → NormalizeScore로 0~100 정규화 후 가중합. 큰 클러스터는 percentageOfNodesToScore로 일부 노드만 평가(기본: 100노드 50%, 5000노드 10%, 하한 5%, 적합 노드 최소 100개).\n- 점수 전략: LeastAllocated(기본, 남는 비율 큰 노드 = 분산) vs MostAllocated(빈 패킹, 노드 축소와 비용 절감).\n- 캐시: Caffeine(자바)·Ristretto(Go)는 TinyLFU 계열, Redis는 표본 추출 근사 LRU/LFU, ZFS는 ARC.\n\n> 기술사 포인트: \"목표 지표 → 알고리즘 → 최적성 근거(교환 논증·리우-레이랜드·OPT) → 실측 비교\" 순서로 쓰고, 계층(CPU·디스크·캐시·클러스터)마다 같은 트레이드오프가 반복됨을 견해로 묶는다.",
 "sum": "스케줄링은 처리량·응답·공정성·마감·적중률의 트레이드오프이며, SJF·EDF·OPT 같은 이론적 최적이 기준선이 된다. 리눅스는 CFS에서 EEVDF(6.6~)로, 캐시는 LRU에서 최근성과 빈도를 결합한 ARC·W-TinyLFU로 진화했고, 쿠버네티스는 Filter·Score 플러그인으로 노드를 고른다.",
 "essay": {
  "q": "스케줄링 알고리즘에 대하여 가. CPU 스케줄링 알고리즘(FCFS·SJF·RR·MLFQ·CFS·EEVDF) 비교 나. 실시간 스케줄링(RMS·EDF)의 스케줄 가능성 검사 다. 캐시 교체 알고리즘(LRU·LFU·ARC·W-TinyLFU)과 쿠버네티스 스케줄러에의 적용",
  "intro": "자원 경쟁을 조정하는 스케줄링은 CPU·디스크·캐시·클러스터 계층마다 처리량·지연·공정성의 트레이드오프로 반복된다.",
  "body": [
   "CPU 스케줄링 비교표와 SJF 최적성(교환 논증), 간트 차트로 평균 대기 시간 계산, CFS(vruntime)와 EEVDF(lag·가상 마감) 차이",
   "RMS 리우-레이랜드 경계 n(2^(1/n)−1)과 응답 시간 분석, EDF U ≤ 1 필요충분조건, 우선순위 역전과 상속",
   "벨라디 OPT 기준선, LRU 스캔 오염과 LFU 에이징 문제, ARC 유령 목록, W-TinyLFU 입장 허가와 적중률 비교",
   "쿠버네티스 스케줄링 프레임워크(Filter→Score→NormalizeScore→Reserve→Permit→Bind)와 LeastAllocated·MostAllocated 선택 기준"
  ],
  "concl": "단일 최적은 없으므로 워크로드의 지표(지연 vs 처리량 vs 비용)를 먼저 정하고, 이론적 최적을 기준선으로 실측해 정책을 고르는 것이 바람직하다.",
  "kw": [
   "SJF",
   "라운드 로빈",
   "EEVDF",
   "리우-레이랜드",
   "EDF",
   "OPT",
   "LRU",
   "W-TinyLFU",
   "Filter·Score"
  ]
 },
 "rel": [
  "dt-online",
  "dt-greedy-apps",
  "fd-streaming"
 ]
},
{
 "id": "ap-consensus",
 "s": "ap",
 "area": "시스템·분산",
 "title": "분산 합의 알고리즘: Paxos·Raft·BFT",
 "kw": [
  "FLP 불가능성",
  "CAP·PACELC",
  "Paxos",
  "Raft",
  "쿼럼 2f+1",
  "PBFT 3f+1",
  "etcd",
  "리더 임대"
 ],
 "cues": [
  [
   "FLP 불가능성 정리의 내용과 실제 시스템이 이를 우회하는 방법은?",
   "완전 비동기 시스템에서는 프로세스 하나만 크래시해도 안전성과 종료를 모두 보장하는 결정적 합의 알고리즘이 없다(Fischer·Lynch·Paterson, 1985). 느린 노드와 죽은 노드를 구별할 수 없기 때문이다. 실제 시스템은 ① 부분 동기 가정(타임아웃·장애 탐지기) ② 무작위화 ③ 안전성은 항상 지키고 활성은 네트워크가 안정될 때만 보장하는 방식으로 우회한다(Paxos·Raft)."
  ],
  [
   "크래시 장애에 2f+1, 비잔틴 장애에 3f+1 노드가 필요한 이유는?",
   "크래시 장애: 어떤 두 과반 쿼럼(f+1)도 최소 한 노드에서 겹치므로 이전 결정이 다음 쿼럼에 전달된다. 따라서 f개 장애를 견디려면 n = 2f+1. 비잔틴 장애: 쿼럼 2f+1 둘의 교집합이 최소 f+1이어야 그중 정직한 노드가 최소 1개 남는다. 2(2f+1) − n ≥ f+1 에서 n ≥ 3f+1."
  ],
  [
   "Paxos의 두 단계를 설명하면?",
   "① Prepare/Promise: 제안자가 번호 n으로 prepare를 보내면 수락자는 n보다 작은 번호를 더 받지 않겠다고 약속하고, 이미 수락한 (번호, 값) 중 최대 번호의 것을 돌려준다. ② Accept/Accepted: 과반의 약속을 받으면 돌아온 값 중 최대 번호의 값(없으면 자기 값)으로 accept(n, v)를 보내고, 과반이 수락하면 선택된다. 이미 선택됐을 수 있는 값을 다음 제안자가 반드시 이어받는 것이 안전성의 핵심이다. Multi-Paxos는 안정된 리더가 1단계를 생략한다."
  ],
  [
   "Raft의 세 하위 문제와 안전성 규칙은?",
   "① 리더 선출: 임기(term), 무작위 선출 타임아웃, 임기당 1표, 과반 득표 시 리더. ② 로그 복제: AppendEntries의 prevLogIndex·prevLogTerm 일치 검사로 로그를 맞추고 과반 복제 시 커밋. ③ 안전성: 후보의 로그가 투표자 이상으로 최신일 때만 투표(선출 제한), 리더는 현재 임기 항목만 복제 수를 세어 커밋한다(이전 임기 항목은 간접 커밋, 논문 그림 8 사례)."
  ],
  [
   "etcd 운영 시 클러스터 크기와 타이머는 어떻게 정하나?",
   "홀수 크기를 권장한다. 짝수로 늘리면 쿼럼만 커지고 허용 장애 수는 그대로다(4노드도 1개만 허용). 공식 FAQ는 7노드 이하를 권하고, 5노드면 2개 장애를 견딘다. 기본 하트비트는 100ms, 선출 타임아웃은 1000ms이며, 선출 타임아웃은 노드 간 RTT의 10배 이상이어야 한다(상한 50초). v3.5 기본값으로 pre-vote가 켜져 있어, 분리됐다 돌아온 노드가 임기를 올려 리더를 흔드는 것을 막는다."
  ],
  [
   "PBFT와 블록체인 합의(PoW·PoS)를 비교하면?",
   "PBFT는 n = 3f+1, pre-prepare·prepare·commit 3단계, O(n²) 메시지, 즉시 최종성을 가지며 허가형 소수 노드에 적합하다(HotStuff 계열은 선형 메시지로 개선). PoW는 작업 증명으로 리더를 확률적으로 뽑아 개방형에서 동작하지만 최종성이 확률적이고 에너지 비용이 크다. PoS는 지분에 비례해 검증자를 고르고 BFT식 투표로 최종성을 더한다(이더리움은 2022년 PoS로 전환)."
  ]
 ],
 "notes": "## 1. 개념과 불가능성\n- 합의(consensus): 장애가 있어도 노드들이 하나의 값(또는 로그 순서)에 동의. 조건은 ① 합의(모두 같은 값) ② 유효성(제안된 값만) ③ 종료.\n- 상태 머신 복제(SMR): 같은 명령 로그를 같은 순서로 적용하면 같은 상태 → 합의는 \"로그 슬롯마다 값 하나를 정하는 문제\".\n- FLP(1985): 비동기 + 크래시 1개 → 결정적 합의는 종료를 보장할 수 없다. 해법은 안전성은 항상, 활성은 부분 동기(타임아웃)일 때만.\n- CAP: 네트워크 분할(P) 중에는 일관성(C)과 가용성(A) 중 하나를 포기. PACELC: 분할이 없을 때도 지연(L)과 일관성(C)의 트레이드오프. 합의 기반 저장소(etcd·ZooKeeper)는 CP.\n## 2. 쿼럼 계산\n- 크래시: n = 2f+1, 쿼럼 ⌊n/2⌋+1. 비잔틴: n = 3f+1, 쿼럼 2f+1(교집합 ≥ f+1이라 정직한 노드가 최소 1개 겹친다).\n\n~~~python\nfrom itertools import combinations\nprint(' n 과반 허용f | BFT f 쿼럼')\nfor n in range(1, 8):\n    fb = (n - 1) // 3\n    print(f'{n:2} {n // 2 + 1:4} {(n - 1) // 2:4} | {fb:5} {2 * fb + 1:4}')\n# → n=3: 과반 2, f=1 / n=4: 과반 3, f=1(짝수는 이득 없음) / n=5: 과반 3, f=2 / n=7: 과반 4, f=3, BFT f=2\ndef min_intersection(n, q):          # 크기 q 쿼럼 두 개의 최소 교집합(전수 조사)\n    S = list(combinations(range(n), q))\n    return min(len(set(a) & set(b)) for a in S for b in S)\nassert all(min_intersection(n, n // 2 + 1) >= 1 for n in range(1, 8))   # 과반끼리는 항상 겹침\nfor f in (1, 2):\n    n = 3 * f + 1\n    print(f'BFT n={n}: 쿼럼 {2*f+1} 두 개의 최소 교집합 = {min_intersection(n, 2*f+1)}')\n# → BFT n=4: 쿼럼 3 두 개의 최소 교집합 = 2\n# → BFT n=7: 쿼럼 5 두 개의 최소 교집합 = 3\n~~~\n\n## 3. Paxos와 Raft\n| 구분 | Paxos(Lamport) | Raft(Ongaro·Ousterhout, 2014) | PBFT(Castro·Liskov, 1999) |\n|---|---|---|---|\n| 장애 모델 | 크래시 | 크래시 | 비잔틴 |\n| 노드 수 | 2f+1 | 2f+1 | 3f+1 |\n| 단계 | prepare → accept | 선출 + AppendEntries | pre-prepare → prepare → commit |\n| 메시지(정상) | O(n) | O(n) | O(n²) |\n| 리더 | 선택(Multi-Paxos) | 강한 리더 필수 | 주(primary) + 뷰 변경 |\n| 특징 | 이론 기반, 변형 많음 | 이해 용이성 목표, 구현 다수 | 즉시 최종성, 허가형 |\n| 사례 | Chubby·Spanner | etcd·Consul·TiKV·CockroachDB | 허가형 블록체인, HotStuff 계열 |\n- Raft 선출: 팔로워가 선출 타임아웃(논문 예 150~300ms) 동안 하트비트를 못 받으면 임기를 올리고 후보가 되어 RequestVote. 타임아웃을 무작위로 흩어 분할 투표를 줄인다.\n\n~~~python\nimport random\n# 한 라운드: 리더 장애 후 5개 팔로워가 [lo, hi) 무작위 타임아웃 뒤 후보가 됨.\n# 첫 후보의 요청이 도착(5ms)하기 전에 깨어난 노드는 경쟁 후보(자기 투표), 나머지는 먼저 온 요청에 1표.\ndef round_success(n, lo, hi, d, rng):\n    t = sorted(rng.uniform(lo, hi) for _ in range(n))\n    rivals = sum(1 for x in t if x - t[0] < d)\n    votes = [1] * rivals\n    for _ in range(n - rivals):\n        votes[rng.randrange(rivals)] += 1\n    return max(votes) >= n // 2 + 1\nrng = random.Random(1)\nfor lo, hi in [(150, 150), (150, 160), (150, 300)]:\n    p = sum(round_success(5, lo, hi, 5, rng) for _ in range(20000)) / 20000\n    exp = f'{1 / p:.2f}' if p else '∞(라이브락)'\n    print(f'타임아웃 {lo}~{hi}ms: 성공률 {p:.3f}, 기대 라운드 {exp}')\n# → 타임아웃 150~150ms: 성공률 0.000, 기대 라운드 ∞(라이브락)\n# → 타임아웃 150~160ms: 성공률 0.291, 기대 라운드 3.43\n# → 타임아웃 150~300ms: 성공률 0.993, 기대 라운드 1.01\n~~~\n- 커밋 규칙: 과반 노드의 matchIndex ≥ N이고 log[N].term == currentTerm인 최대 N까지 커밋. 이전 임기 항목은 복제 수를 세어 직접 커밋하지 않는다(덮어쓰일 수 있음).\n\n~~~python\ndef commit_index(match, log_terms, current_term, old_commit):\n    n = len(match)\n    for N in range(max(match), old_commit, -1):\n        if sum(m >= N for m in match) >= n // 2 + 1 and log_terms[N] == current_term:\n            return N\n    return old_commit\nlog_terms = [0, 1, 1, 2, 2, 4, 4]          # 인덱스 1~6 항목의 임기(0은 더미)\nprint(commit_index([6, 6, 4, 3, 1], log_terms, 4, 1))   # → 1  (5·6 과반 미달, 3·4는 이전 임기)\nprint(commit_index([6, 6, 5, 3, 1], log_terms, 4, 1))   # → 5  (현재 임기 5가 과반 → 1~5 함께 커밋)\n~~~\n\n## 4. 비잔틴·블록체인과 시간 가정\n- PBFT는 정상 경로 3단계, 주 노드 장애 시 뷰 변경. HotStuff는 투표를 리더에게 모아 메시지를 선형으로 줄였다.\n- PoW는 확률적 최종성(블록이 쌓일수록 뒤집힐 확률 감소), PoS는 검증자 투표로 최종성을 더한다.\n- 리더 임대(lease): 리더가 임대 기간 동안 쿼럼 확인 없이 읽기 응답 → 시계 드리프트 상한을 가정. 가정 없이 선형화 읽기를 하려면 ReadIndex처럼 하트비트로 리더십을 확인한다. Spanner는 TrueTime 불확실 구간만큼 커밋을 대기한다.\n## 5. 실무 연결(etcd·쿠버네티스)\n- 쿠버네티스의 모든 상태는 etcd(Raft)에 저장 → 제어 평면은 보통 3·5노드. 짝수 노드는 허용 장애가 늘지 않는다.\n- etcd 기본: 하트비트 100ms, 선출 타임아웃 1000ms(RTT의 10배 이상 권장, 상한 50초), v3.5에서 pre-vote 기본 활성. 디스크 fsync 지연이 길면 하트비트가 밀려 불필요한 재선출이 생긴다.\n- 멤버 교체는 한 번에 한 노드씩(learner로 먼저 따라잡게 한 뒤 승격).\n\n> 기술사 포인트: \"FLP로 한계 제시 → 쿼럼 교집합으로 안전성 증명 → Paxos·Raft·PBFT 비교표 → etcd 운영 수치(홀수·타임아웃)\"로 이론과 운영을 연결하면 차별화된다.",
 "sum": "분산 합의는 FLP 불가능성 때문에 안전성은 항상, 활성은 부분 동기에서만 보장하는 방식으로 설계된다. 크래시 장애는 과반 쿼럼(2f+1), 비잔틴 장애는 3f+1이 필요하며, 실무에서는 이해하기 쉬운 Raft가 etcd 등에서 널리 쓰이고 홀수 노드·RTT 10배 이상 선출 타임아웃이 운영 원칙이다.",
 "essay": {
  "q": "분산 합의 알고리즘에 대하여 가. FLP 불가능성과 CAP 정리 나. Raft의 리더 선출·로그 복제·안전성 다. 크래시 장애 허용(Paxos·Raft)과 비잔틴 장애 허용(PBFT)의 쿼럼 비교 및 etcd 운영 시 고려사항",
  "intro": "상태 머신 복제의 핵심인 합의는 장애와 비동기 네트워크 속에서 하나의 로그 순서에 동의하는 문제이며, 쿠버네티스 제어 평면(etcd)의 신뢰성을 좌우한다.",
  "body": [
   "FLP 불가능성(비동기 + 크래시 1개)과 우회 방법(부분 동기·무작위화), CAP·PACELC와 CP 시스템",
   "Raft 리더 선출(임기·무작위 타임아웃·선출 제한), AppendEntries 일치 검사, 현재 임기 항목만 직접 커밋하는 이유",
   "쿼럼 교집합 증명: 크래시 2f+1, 비잔틴 3f+1, Paxos·Raft·PBFT 비교표(단계·메시지 복잡도·사례)",
   "etcd 운영: 홀수 노드(3·5, 7 이하), 하트비트 100ms·선출 1000ms, RTT 10배 규칙, pre-vote, learner, 디스크 지연"
  ],
  "concl": "합의 알고리즘 선택은 장애 모델(크래시 vs 비잔틴)과 참여자 신뢰 범위로 결정하고, 운영에서는 쿼럼 크기와 타이머를 네트워크·디스크 실측에 맞추는 것이 가용성의 핵심이라고 본다.",
  "kw": [
   "FLP",
   "CAP",
   "Paxos",
   "Raft",
   "쿼럼",
   "2f+1",
   "3f+1",
   "PBFT",
   "etcd"
  ]
 },
 "rel": [
  "ap-distributed",
  "dt-parallel",
  "ap-scheduling"
 ]
},
{
 "id": "ap-distributed",
 "s": "ap",
 "area": "시스템·분산",
 "title": "분산 알고리즘: 일관 해싱·논리 시계·가십",
 "kw": [
  "일관 해싱",
  "가상 노드",
  "랑데부 해싱",
  "램포트 시계",
  "벡터 시계",
  "HLC",
  "가십 프로토콜",
  "CRDT"
 ],
 "cues": [
  [
   "모듈러 해싱 대신 일관 해싱을 쓰는 이유는?",
   "hash(k) mod N은 노드 수가 N→N+1로 바뀌면 키의 약 N/(N+1)(10→11이면 약 91%)가 다른 노드로 이동한다. 일관 해싱은 노드와 키를 같은 해시 링에 놓고 시계 방향 첫 노드에 배정하므로, 노드 추가 시 새 노드가 맡는 구간의 키(기대값 1/(N+1))만 이동한다. 조회는 정렬된 링 위치에서 이진 탐색으로 O(log(노드 수 × 가상 노드 수))이다."
  ],
  [
   "가상 노드(vnode)는 어떤 문제를 해결하나?",
   "노드당 링 위치가 하나면 구간 길이 편차가 커서 부하가 불균형하고, 노드 추가·제거 시 이웃 한 노드에 부하가 몰린다. 노드마다 여러 위치(가상 노드)를 두면 구간이 잘게 나뉘어 부하 편차가 대략 1/√(가상 노드 수) 비율로 줄고, 이동 부하가 여러 노드로 분산된다. 용량이 큰 노드에 가상 노드를 더 주어 가중치도 표현한다(Cassandra 4.0 num_tokens 기본 16)."
  ],
  [
   "램포트 시계와 벡터 시계의 차이는?",
   "램포트 시계: 정수 하나, 이벤트마다 +1, 수신 시 max(로컬, 메시지)+1. a→b이면 L(a) < L(b)이지만 역은 성립하지 않아 동시성을 판별할 수 없다. 벡터 시계: 프로세스 수 n 크기 벡터, 수신 시 성분별 max 후 자기 성분 +1. V(a) < V(b) ⇔ a→b이고, 어느 쪽도 작지 않으면 동시(∥)라 충돌 탐지에 쓴다. 대신 크기가 O(n)이다."
  ],
  [
   "하이브리드 논리 시계(HLC)의 목적과 동작은?",
   "물리 시각에 가까우면서 인과 순서를 보장하는 타임스탬프를 상수 크기로 만든다. (l, c)에서 l은 지금까지 본 최대 물리 시각, c는 같은 l 안의 논리 카운터다. 송신 시 l = max(l, pt), 수신 시 l = max(l, m.l, pt)로 하고 l이 같으면 c를 증가, 바뀌면 0으로 한다. CockroachDB가 트랜잭션 타임스탬프에 사용하며, 노드의 시계가 클러스터 절반 이상과 허용 최대 오프셋의 80% 넘게 어긋나면 그 노드를 즉시 중단시켜 정합성을 지킨다."
  ],
  [
   "가십 프로토콜이 O(log n) 라운드에 전파되는 이유는?",
   "초기에는 감염 노드 수가 매 라운드 거의 두 배가 되므로(지수 확산) 약 log₂ n 라운드에 절반이 감염되고, 마지막 남은 노드들을 찾는 데 ln n 라운드 정도가 더 걸린다. 푸시 가십의 전체 라운드 수는 log₂ n + ln n + O(1)로 알려져 있다. 노드당 메시지가 라운드마다 상수라 확장성이 좋고 장애에 강하다(SWIM 멤버십, Cassandra 가십, HashiCorp memberlist)."
  ],
  [
   "CRDT가 조정 없이 수렴하는 조건은?",
   "상태 기반 CRDT는 상태가 반격자(join-semilattice)를 이루고 병합 연산이 교환·결합·멱등(최소 상한)이면, 메시지가 어떤 순서·중복으로 도착해도 모든 복제본이 같은 상태로 수렴한다(강한 최종 일관성). 연산 기반 CRDT는 동시 연산이 교환 가능해야 한다. 예: G-Counter(노드별 카운터의 성분별 max), PN-Counter, OR-Set, LWW-Register."
  ]
 ],
 "notes": "## 1. 개념\n- 분산 알고리즘의 공통 제약: 전역 시계 없음, 메시지 지연·유실, 부분 장애, 노드 증감. 이 노트는 ① 데이터 배치(일관 해싱) ② 순서(논리 시계) ③ 정보 확산(가십) ④ 조정(리더 선출·CRDT·스냅샷)을 다룬다.\n## 2. 일관 해싱과 변형\n| 방식 | 조회 비용 | 노드 증감 시 이동 | 메모리 | 특징·사례 |\n|---|---|---|---|---|\n| 모듈러 hash mod N | O(1) | 약 N/(N+1) | 없음 | 정적 샤딩에만 |\n| 일관 해싱(Karger 1997) | O(log V) | 약 1/(N+1) | 링 V개 | Dynamo·Cassandra 토큰 링 |\n| + 가상 노드 | O(log V) | 1/(N+1), 여러 노드로 분산 | V = N×v | 부하 균형, 가중치 |\n| 랑데부(HRW) 해싱 | O(N) | 1/(N+1) | 없음 | 키마다 점수 최대 노드, 캐시·CDN |\n| 점프 해시(2014) | O(ln N) | 1/(N+1) | 없음 | 버킷 번호가 끝에서만 증감 |\n| Maglev 해싱 | O(1) 테이블 | 거의 최소 | 룩업 테이블 | L4 로드밸런서 |\n\n~~~python\nimport hashlib, bisect, statistics\ndef h(s): return int.from_bytes(hashlib.md5(s.encode()).digest()[:8], 'big')\nclass Ring:\n    def __init__(self, nodes, vnodes=1):\n        self.pts = sorted((h(f'{n}#{i}'), n) for n in nodes for i in range(vnodes))\n        self.keys = [p for p, _ in self.pts]\n    def get(self, key):                    # 시계 방향 첫 노드\n        return self.pts[bisect.bisect(self.keys, h(key)) % len(self.pts)][1]\nkeys = [f'user:{i}' for i in range(20000)]\nold = [f'node{i}' for i in range(10)]; new = old + ['node10']\nmoved = sum(h(k) % 10 != h(k) % 11 for k in keys) / len(keys)\nprint(f'모듈러 재배치 {moved:.3f} (이론 {1 - 1/11:.3f})')   # → 모듈러 재배치 0.907 (이론 0.909)\nfor v in (1, 100):\n    a, b = Ring(old, v), Ring(new, v)\n    mv = sum(a.get(k) != b.get(k) for k in keys) / len(keys)\n    load = [sum(1 for k in keys if b.get(k) == n) for n in new]\n    print(f'vnode={v:3}: 재배치 {mv:.3f} (이상 {1/11:.3f}), 부하 변동계수 {statistics.pstdev(load)/statistics.mean(load):.2f}')\n# → vnode=  1: 재배치 0.221 (이상 0.091), 부하 변동계수 0.83\n# → vnode=100: 재배치 0.089 (이상 0.091), 부하 변동계수 0.10\n~~~\n- 해석: 가상 노드가 1개면 새 노드가 운 좋게 긴 구간을 차지해 22%가 이동하고 부하 편차도 크다. 100개면 이동 비율이 이론값 1/11에 수렴하고 편차가 0.10으로 준다.\n## 3. 논리 시계\n- 램포트(1978): happened-before(→)를 보존하는 스칼라. 전체 순서가 필요하면 (L, 프로세스 id)로 동점 처리.\n- 벡터 시계: V(a) < V(b) ⇔ a→b. 비교 불가면 동시 → Dynamo류 저장소의 충돌(형제 버전) 탐지.\n\n~~~python\nevents = [('local', 0), ('send', 0, 'm1'), ('send', 2, 'm2'), ('recv', 1, 'm1'),\n          ('local', 2), ('send', 1, 'm3'), ('recv', 0, 'm2'), ('recv', 2, 'm3')]\nL = [0, 0, 0]; V = [[0] * 3 for _ in range(3)]; box = {}; stamp = {}\nfor i, e in enumerate(events):\n    kind, p = e[0], e[1]\n    if kind == 'recv':\n        lt, vt = box[e[2]]\n        L[p] = max(L[p], lt) + 1                       # 램포트\n        V[p] = [max(a, b) for a, b in zip(V[p], vt)]; V[p][p] += 1   # 벡터\n    else:\n        L[p] += 1; V[p][p] += 1\n        if kind == 'send': box[e[2]] = (L[p], V[p][:])\n    stamp[f'e{i}'] = (L[p], tuple(V[p]))\n    print(f'e{i} {kind:5} P{p} L={L[p]} V={V[p]}')\n# → e3 recv  P1 L=3 V=[2, 1, 0] … e7 recv  P2 L=5 V=[2, 2, 3]\ndef rel(a, b):\n    va, vb = stamp[a][1], stamp[b][1]\n    if va != vb and all(x <= y for x, y in zip(va, vb)): return '→'\n    if va != vb and all(y <= x for x, y in zip(va, vb)): return '←'\n    return '∥'\nprint('e0, e7:', rel('e0', 'e7'))                                  # → e0, e7: →\nprint('e4, e3:', rel('e4', 'e3'), stamp['e4'][0], stamp['e3'][0])  # → e4, e3: ∥ 2 3\n~~~\n- 마지막 줄: 램포트 값은 2 < 3이지만 실제로는 동시 이벤트다. 램포트 값만으로는 인과를 단정할 수 없다.\n- HLC: (l, c)로 물리 시각 근처를 유지하면서 인과를 보장. 송신 l = max(l, pt), 수신 l = max(l, m.l, pt), l이 그대로면 c 증가, 바뀌면 c = 0.\n## 4. 가십·리더 선출·스냅샷·CRDT\n\n~~~python\nimport random, math\ndef rounds_to_all(n, rng):                # 푸시 가십: 감염 노드가 매 라운드 무작위 1명에게 전달\n    infected = {0}; r = 0\n    while len(infected) < n:\n        r += 1\n        infected |= {rng.randrange(n) for _ in infected}\n    return r\nrng = random.Random(42)\nfor n in (100, 1000, 10000):\n    avg = sum(rounds_to_all(n, rng) for _ in range(20)) / 20\n    print(f'n={n:5}: 평균 {avg:4.1f} 라운드, log₂n + ln n = {math.log2(n) + math.log(n):4.1f}')\n# → n=  100: 평균 12.5 라운드, log₂n + ln n = 11.2\n# → n= 1000: 평균 18.2 라운드, log₂n + ln n = 16.9\n# → n=10000: 평균 23.2 라운드, log₂n + ln n = 22.5\n~~~\n- 리더 선출: 불리(Bully) 알고리즘은 자신보다 id가 큰 노드에 선거 메시지를 보내 응답이 없으면 스스로 리더가 된다(최악 O(n²) 메시지). 링 알고리즘(Chang-Roberts)은 평균 O(n log n). 실무에서는 합의(Raft) 또는 임대(쿠버네티스 Lease 객체)로 대체한다.\n- 챈디-램포트 스냅샷: FIFO 채널 가정, 마커를 받은 노드가 자기 상태를 기록하고 모든 출력 채널로 마커를 보내며, 마커 전에 도착한 메시지를 채널 상태로 기록 → 일관된 전역 스냅샷. Flink 체크포인트의 배리어가 이 아이디어의 변형이다.\n- CRDT: 병합이 교환·결합·멱등이면 조정 없이 수렴. 협업 편집(Yjs·Automerge), 다중 리전 액티브-액티브 저장소에 쓰인다.\n## 5. 실무 연결\n- Cassandra: 토큰 링 + 가상 노드(4.0 기본 num_tokens 16, 복제 계수 기반 토큰 할당), 가십으로 멤버십 전파.\n- 캐시 샤딩(Memcached 클라이언트 ketama), Envoy 링 해시·Maglev 로드밸런싱, Consul·Serf는 SWIM 가십.\n\n> 기술사 포인트: 일관 해싱은 \"이동 비율 1/(N+1)\"과 \"가상 노드로 편차 감소\"를 수치로, 논리 시계는 \"램포트는 인과의 필요조건만, 벡터는 필요충분\"을 대비해 쓰면 된다.",
 "sum": "일관 해싱은 노드 증감 시 키 이동을 약 1/(N+1)로 줄이고 가상 노드로 부하를 고르게 한다. 램포트 시계는 인과 순서를 보존하지만 동시성을 판별하지 못하고 벡터 시계는 판별할 수 있으며, HLC는 물리 시각 근처의 상수 크기 타임스탬프를 준다. 가십은 O(log n) 라운드에 전파되고 CRDT는 조정 없이 수렴한다.",
 "essay": {
  "q": "분산 시스템 알고리즘에 대하여 가. 일관 해싱과 가상 노드(모듈러 해싱 대비 재배치 비율) 나. 램포트 시계·벡터 시계·하이브리드 논리 시계 비교 다. 가십 프로토콜과 CRDT의 원리 및 적용 사례",
  "intro": "전역 시계와 고정 멤버십이 없는 분산 환경에서는 데이터 배치·이벤트 순서·정보 확산을 각각 확률적·논리적 기법으로 해결한다.",
  "body": [
   "모듈러 해싱 재배치 N/(N+1) vs 일관 해싱 1/(N+1), 링 이진 탐색 조회, 가상 노드로 부하 편차 감소, 랑데부·점프·Maglev 해싱 비교",
   "happened-before 관계, 램포트 시계(필요조건만 보장), 벡터 시계(필요충분, O(n) 크기), HLC(l, c) 갱신 규칙과 CockroachDB",
   "푸시 가십 전파 라운드 log₂n + ln n, SWIM 멤버십, 불리 리더 선출과 쿠버네티스 Lease",
   "CRDT 반격자·교환·결합·멱등 병합과 강한 최종 일관성, 챈디-램포트 스냅샷"
  ],
  "concl": "강한 일관성이 필요한 메타데이터는 합의로, 대량 데이터 배치와 상태 전파는 일관 해싱·가십·CRDT로 분리하는 계층적 설계가 확장성과 정합성을 함께 얻는 길이라고 본다.",
  "kw": [
   "일관 해싱",
   "가상 노드",
   "1/(N+1)",
   "램포트 시계",
   "벡터 시계",
   "HLC",
   "가십",
   "CRDT",
   "챈디-램포트"
  ]
 },
 "rel": [
  "ap-consensus",
  "fd-hashing",
  "dt-randomized"
 ]
},
{
 "id": "ap-graph-apps",
 "s": "ap",
 "area": "시스템·분산",
 "title": "그래프 응용: 페이지랭크·추천·커뮤니티 탐지",
 "kw": [
  "페이지랭크",
  "감쇠 계수 0.85",
  "멱법",
  "HITS",
  "협업 필터링",
  "루뱅·레이던",
  "HNSW",
  "Pregel"
 ],
 "cues": [
  [
   "페이지랭크의 정의와 감쇠 계수의 역할은?",
   "PR(v) = (1−d)/N + d·∑ PR(u)/outdeg(u) (u는 v로 링크하는 페이지). 무작위 서퍼가 확률 d(보통 0.85)로 링크를 따라가고 1−d로 임의 페이지로 순간 이동하는 마르코프 체인의 정상 분포다. 순간 이동이 체인을 기약·비주기로 만들어 정상 분포가 유일하게 존재하고, 멱법의 수렴 속도는 두 번째 고유값 크기(≤ d)가 정한다."
  ],
  [
   "멱법으로 페이지랭크를 구할 때 복잡도와 댕글링 노드 처리는?",
   "한 번 반복은 모든 간선을 한 번 훑으므로 O(V+E)이고, 오차가 매 반복 약 d배로 줄어 반복 횟수는 대략 log(ε)/log(d)이다(d = 0.85, ε = 10⁻⁶이면 약 85회 이하). 나가는 링크가 없는 댕글링 노드의 확률 질량은 모든 노드에 균등 분배해 확률 합 1을 유지한다. 희소 행렬 곱이라 Pregel·Spark GraphX 같은 BSP 시스템으로 분산 처리하기 쉽다."
  ],
  [
   "HITS와 페이지랭크의 차이는?",
   "HITS(Kleinberg)는 질의에 관련된 부분 그래프에서 허브 점수(좋은 권위 페이지를 가리킴)와 권위 점수(좋은 허브가 가리킴)를 a = Aᵀh, h = Aa로 번갈아 갱신하며, 각각 AᵀA·AAᵀ의 주 고유벡터로 수렴한다. 페이지랭크는 질의와 무관하게 전체 그래프에서 미리 계산하는 단일 점수이고, 순간 이동 덕분에 스팸·고립 구조에 덜 민감하다."
  ],
  [
   "협업 필터링에서 행렬 분해를 쓰는 이유는?",
   "사용자×아이템 평점 행렬은 매우 희소하다. R ≈ P·Qᵀ(잠재 차원 k ≪ 사용자·아이템 수)로 분해하면 관측된 평점만으로 학습해 빈칸을 예측하고 유사도를 잠재 공간에서 계산할 수 있다. 손실 ∑(r − pᵤ·qᵢ)² + λ(‖p‖² + ‖q‖²)를 SGD나 ALS(한쪽을 고정하면 최소제곱이 되어 병렬화 쉬움)로 최소화한다. 콜드 스타트는 내용 기반 특징이나 그래프 임베딩으로 보완한다."
  ],
  [
   "루뱅과 레이던 커뮤니티 탐지의 차이는?",
   "둘 다 모듈러리티 Q = ∑꼴(내부 간선 비율 − 기대 비율)를 탐욕적으로 최대화한다. 루뱅(2008)은 ① 노드를 이웃 군집으로 옮겨 Q 증가가 최대인 곳에 두는 지역 이동 ② 군집을 한 노드로 압축하는 집계를 반복하며 대규모 그래프에서 빠르다. 다만 내부가 끊어진 군집을 만들 수 있다. 레이던(2019)은 정제 단계를 추가해 군집이 잘 연결되도록 보장하고 더 빠르게 수렴한다. 모듈러리티에는 작은 군집을 못 찾는 해상도 한계가 있다."
  ],
  [
   "HNSW가 근사 최근접 이웃 검색에서 빠른 이유는?",
   "계층형 작은 세계 그래프: 상위 층일수록 노드가 확률적으로 적어 긴 간선으로 멀리 이동하고, 아래층으로 내려가며 탐욕 탐색을 정밀화한다(스킵 리스트와 유사). 각 층은 노드당 최대 M개 이웃을 유지하고, 탐색 시 빔 크기 efSearch로 재현율과 속도를 조절한다. 실험적으로 로그에 가까운 탐색 비용을 보이지만 정확도 보장은 없고 메모리 사용이 크다. pgvector(0.5.0부터)·벡터 DB가 사용한다."
  ]
 ],
 "notes": "## 1. 개념\n- 그래프 응용 알고리즘은 \"관계 구조에서 중요도·유사도·군집을 계산\"하는 문제다. 검색 순위(페이지랭크), 추천(협업 필터링·그래프 임베딩), 이상 탐지·조직 분석(커뮤니티), 벡터 검색(근사 최근접 이웃 그래프)이 대표적이다.\n## 2. 페이지랭크(Brin·Page, 1998)\n- 행렬식: PR = d·M·PR + (1−d)/N·𝟙 (M은 열 확률 행렬). 구글 행렬 G = dM + (1−d)/N·J의 고유값 1 고유벡터 = 정상 분포.\n- 정당성: 순간 이동으로 G의 모든 원소가 양수 → 페론-프로베니우스 정리에 따라 유일한 양의 정상 분포가 있고 멱법이 수렴한다. |λ₂| ≤ d이므로 오차가 매 반복 d배 이하로 감소.\n\n~~~python\nG = {'A': ['B', 'C'], 'B': ['C'], 'C': ['A'], 'D': ['C'], 'E': []}   # E는 댕글링\ndef pagerank(G, d=0.85, tol=1e-10):\n    N = len(G); pr = {v: 1 / N for v in G}; it = 0\n    while True:\n        it += 1\n        dangling = sum(pr[v] for v in G if not G[v])\n        new = {v: (1 - d) / N + d * dangling / N for v in G}\n        for u, outs in G.items():\n            for v in outs:\n                new[v] += d * pr[u] / len(outs)\n        diff = sum(abs(new[v] - pr[v]) for v in G); pr = new\n        if diff < tol: return pr, it\npr, it = pagerank(G)\nprint({v: round(x, 4) for v, x in sorted(pr.items(), key=lambda kv: -kv[1])})\n# → {'C': 0.3799, 'A': 0.3591, 'B': 0.1887, 'D': 0.0361, 'E': 0.0361}\nprint('반복', it, '합', round(sum(pr.values()), 6))     # → 반복 45 합 1.0\nimport numpy as np                  # 검증: 구글 행렬의 고유값 1 고유벡터\nidx = {v: i for i, v in enumerate(G)}; N = len(G); M = np.zeros((N, N))\nfor u, outs in G.items():\n    for v in (outs or list(G)):\n        M[idx[v], idx[u]] = 1 / len(outs or G)\nw, vec = np.linalg.eig(0.85 * M + 0.15 / N)\nx = np.real(vec[:, np.argmax(np.real(w))]); x /= x.sum()\nassert np.allclose(x, [pr[v] for v in G], atol=1e-8)\nprint('고유벡터와 일치')            # → 고유벡터와 일치\n~~~\n- 해석: 들어오는 링크가 없는 D·E는 순간 이동 몫 (1−d)/N에 댕글링 몫만 받는다. C는 세 곳에서 링크를 받아 1위. 반복 45회는 이론 상한 log(10⁻¹⁰)/log(0.85) ≈ 142회보다 훨씬 적다.\n- 변형: 개인화 페이지랭크(순간 이동을 특정 노드로) → 추천·\"친구의 친구\", TrustRank(스팸 억제).\n## 3. 추천과 커뮤니티 탐지\n| 기법 | 핵심 아이디어 | 복잡도·특성 | 활용 |\n|---|---|---|---|\n| 페이지랭크 | 무작위 서퍼 정상 분포 | 반복당 O(V+E) | 검색 순위, 영향력 |\n| HITS | 허브·권위 상호 강화 | AᵀA 주 고유벡터 | 질의 의존 순위 |\n| 협업 필터링(이웃) | 비슷한 사용자·아이템 | 유사도 계산 O(n²) 위험 | 아이템 기반 추천 |\n| 행렬 분해(SGD·ALS) | R ≈ PQᵀ 잠재 요인 | 반복당 O(관측 수 × k) | 넷플릭스류 추천 |\n| 루뱅 / 레이던 | 모듈러리티 탐욕 최대화 + 집계 | 대규모에서 거의 선형(실험적) | 커뮤니티, 사기 탐지 |\n| HNSW | 계층 그래프 탐욕 탐색 | 실험적 로그 수준, 메모리 큼 | 벡터 DB·RAG |\n- 모듈러리티 Q = (1/2m) ∑ᵢⱼ [Aᵢⱼ − kᵢkⱼ/2m] δ(cᵢ, cⱼ). 무작위 그래프 대비 군집 내부 간선이 얼마나 많은지 측정. 최대화 자체는 NP-hard라 탐욕 휴리스틱을 쓴다.\n\n~~~python\nimport random\nedges = [(0,1),(0,2),(1,2),(2,3),(0,3),(1,3), (4,5),(4,6),(5,6),(6,7),(4,7),(5,7),\n         (8,9),(8,10),(9,10), (3,4),(7,8),(2,9)]            # 세 덩어리 + 다리 3개\nadj = {}\nfor u, v in edges:\n    adj.setdefault(u, set()).add(v); adj.setdefault(v, set()).add(u)\nm = len(edges); k = {v: len(adj[v]) for v in adj}\ndef modularity(comm):\n    q = 0.0\n    for c in set(comm.values()):\n        inside = sum(1 for u, v in edges if comm[u] == c and comm[v] == c)\n        tot = sum(k[v] for v in adj if comm[v] == c)\n        q += inside / m - (tot / (2 * m)) ** 2\n    return q\ndef local_moving(seed=0):                    # 루뱅 1단계: 이웃 군집으로 옮겨 Q가 오르면 이동\n    comm = {v: v for v in adj}; rng = random.Random(seed); moved = True\n    while moved:\n        moved = False; order = list(adj); rng.shuffle(order)\n        for v in order:\n            best, best_q, old = comm[v], modularity(comm), comm[v]\n            for c in {comm[u] for u in adj[v]}:\n                comm[v] = c; q = modularity(comm)\n                if q > best_q + 1e-12: best, best_q = c, q\n                comm[v] = old\n            if best != old: comm[v] = best; moved = True\n    return comm\ncomm = local_moving()\nprint(sorted(sorted(v for v in adj if comm[v] == c) for c in set(comm.values())))\n# → [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10]]\nprint(round(modularity(comm), 4), round(modularity({v: 0 for v in adj}), 4))   # → 0.4815 0.0\n~~~\n- 실제 루뱅은 Q 변화량을 군집 차수 합으로 O(1)에 계산하고, 집계 단계로 군집을 노드로 압축해 반복한다(여기서는 이해를 위해 Q 전체를 재계산).\n## 4. 근사 최근접 이웃과 대규모 처리\n- HNSW 바닥층의 핵심은 \"이웃 그래프 위 빔 탐색\"이다. 빔 크기 ef를 키우면 재현율이 오르고 거리 계산이 늘어난다.\n\n~~~python\nimport numpy as np, heapq\nrng = np.random.default_rng(0)\nX = rng.normal(size=(2000, 16)).astype(np.float32); Q = rng.normal(size=(50, 16)).astype(np.float32)\nD = ((X[:, None, :] - X[None, :, :]) ** 2).sum(-1)\nnbr = np.argsort(D, axis=1)[:, 1:17]                  # 각 점의 최근접 16개를 간선으로\ndef search(q, ef, k=10, entry=0):\n    dist = lambda i: float(((X[i] - q) ** 2).sum())\n    seen = {entry}; d0 = dist(entry); evals = 1\n    cand = [(d0, entry)]; best = [(-d0, entry)]        # 후보(최소 힙), 결과(최대 힙, 크기 ef)\n    while cand:\n        d, i = heapq.heappop(cand)\n        if d > -best[0][0]: break\n        for j in nbr[i]:\n            if j in seen: continue\n            seen.add(j); dj = dist(j); evals += 1\n            if len(best) < ef or dj < -best[0][0]:\n                heapq.heappush(cand, (dj, j)); heapq.heappush(best, (-dj, j))\n                if len(best) > ef: heapq.heappop(best)\n    return [i for _, i in sorted((-d, i) for d, i in best)][:k], evals\ntruth = [set(np.argsort(((X - q) ** 2).sum(1))[:10]) for q in Q]\nfor ef in (10, 40, 160):\n    rec = ev = 0\n    for q, t in zip(Q, truth):\n        res, e = search(q, ef); rec += len(t & set(res)) / 10; ev += e\n    print(f'ef={ef:3}: recall@10 {rec / len(Q):.2f}, 거리 계산 {ev / len(Q):4.0f}회 (전수 2000회)')\n# → ef= 10: recall@10 0.73, 거리 계산  145회 (전수 2000회)\n# → ef= 40: recall@10 0.90, 거리 계산  338회 (전수 2000회)\n# → ef=160: recall@10 0.97, 거리 계산  757회 (전수 2000회)\n~~~\n- Pregel(2010): 정점 중심 BSP. 슈퍼스텝마다 정점이 메시지를 받아 상태를 갱신하고 이웃에 메시지를 보내며, 모두 정지 투표하면 종료. 페이지랭크·최단경로·연결 요소가 전형적이다(Giraph·Spark GraphX).\n- 그래프 신경망(GCN·GraphSAGE): 이웃 특징을 집계하는 메시지 전달을 층마다 반복해 노드 임베딩을 학습 → 추천·사기 탐지.\n## 5. 실무 연결·최신 동향\n- 벡터 검색: pgvector는 0.5.0(2023)부터 HNSW 인덱스 지원. 파라미터 M·efConstruction·efSearch로 메모리·구축 시간·재현율을 조절한다. 디스크 기반 대안으로 IVF-PQ·DiskANN 계열이 있다.\n- 플랫폼 관점: 서비스 호출 그래프에 페이지랭크·커뮤니티 탐지를 적용하면 장애 영향이 큰 핵심 서비스와 결합도가 높은 모듈 경계를 찾을 수 있다.\n\n> 기술사 포인트: 페이지랭크는 \"마르코프 체인 정상 분포 + 감쇠 계수로 유일성·수렴 보장 + 반복당 O(V+E)\"를, 커뮤니티·ANN은 \"정확해가 어려워(NP-hard·고차원) 휴리스틱과 재현율-비용 트레이드오프로 푼다\"를 견해로 제시한다.",
 "sum": "페이지랭크는 감쇠 계수 0.85의 무작위 서퍼 마르코프 체인 정상 분포를 멱법으로 반복당 O(V+E)에 구한다. 추천은 협업 필터링·행렬 분해, 커뮤니티 탐지는 모듈러리티를 탐욕적으로 최대화하는 루뱅·레이던, 벡터 검색은 HNSW 그래프 빔 탐색으로 재현율과 비용을 조절하며, 대규모 처리는 Pregel 같은 BSP 모델을 쓴다.",
 "essay": {
  "q": "그래프 응용 알고리즘에 대하여 가. 페이지랭크의 원리(마르코프 체인·감쇠 계수)와 멱법 계산 과정 나. 커뮤니티 탐지(모듈러리티, 루뱅·레이던) 다. 추천 시스템과 벡터 검색(행렬 분해, HNSW)에의 그래프 알고리즘 활용",
  "intro": "관계 데이터에서 중요도·군집·유사도를 계산하는 그래프 알고리즘은 검색·추천·벡터 DB·장애 분석의 기반이다.",
  "body": [
   "페이지랭크 식과 무작위 서퍼 모델, 감쇠 계수 0.85의 역할(기약·비주기 → 유일 정상 분포), 멱법 반복과 댕글링 처리, 수렴 속도 |λ₂| ≤ d, HITS 비교",
   "모듈러리티 정의와 NP-hard, 루뱅의 지역 이동·집계 단계, 레이던의 정제 단계와 연결성 보장, 해상도 한계",
   "협업 필터링과 행렬 분해(SGD·ALS), 개인화 페이지랭크, HNSW 계층 구조와 M·efSearch에 따른 재현율-비용 트레이드오프",
   "Pregel BSP 정점 중심 처리와 GNN 메시지 전달, 서비스 의존 그래프 분석 등 실무 적용"
  ],
  "concl": "대규모 그래프 문제는 정확해보다 수렴 보장(페이지랭크)과 근사 품질(커뮤니티·ANN)을 측정 가능한 지표로 관리하는 것이 핵심이며, 플랫폼 운영 데이터에도 같은 기법을 적용할 가치가 크다고 본다.",
  "kw": [
   "페이지랭크",
   "감쇠 계수",
   "마르코프 체인",
   "멱법",
   "모듈러리티",
   "루뱅",
   "레이던",
   "HNSW",
   "Pregel"
  ]
 },
 "rel": [
  "ap-graph",
  "dt-approx",
  "ap-ml-classic"
 ]
}
);
