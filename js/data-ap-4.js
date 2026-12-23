/* 알고리즘 코넬 노트 데이터 (ap4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ap-string-match",
 "s": "ap",
 "area": "문자열·압축",
 "title": "문자열 매칭: KMP·보이어-무어·라빈-카프",
 "kw": [
  "KMP",
  "실패 함수",
  "보이어-무어",
  "호스풀",
  "라빈-카프",
  "Z 알고리즘",
  "ReDoS",
  "NFA·DFA"
 ],
 "cues": [
  [
   "단순(브루트포스) 매칭의 최악 시간과 그 입력은?",
   "모든 시작 위치 n-m+1곳에서 최대 m번 비교하므로 O(nm)입니다. T=aaaa…a, P=aa…ab처럼 매번 마지막 문자에서 불일치하는 입력이 최악입니다. 불일치 때 이미 본 문자 정보를 버리는 것이 근본 원인입니다."
  ],
  [
   "KMP의 실패 함수 π[q]의 정의와 탐색이 O(n+m)인 이유는?",
   "π[q]는 P[0..q]의 진접두사이면서 접미사인 문자열 중 가장 긴 길이입니다. 탐색에서 일치 길이 k는 텍스트 문자마다 최대 1 증가하고, 실패 링크를 따라갈 때마다 1 이상 감소하므로 감소 총횟수 ≤ 증가 총횟수 ≤ n입니다(포텐셜 논증). 전처리도 같은 논리로 O(m)이라 전체 O(n+m)이고 텍스트 포인터가 뒤로 가지 않습니다."
  ],
  [
   "보이어-무어가 실무에서 빠른 이유와 두 가지 이동 규칙은?",
   "패턴을 오른쪽에서 왼쪽으로 비교하고, 불일치 시 ① 나쁜 문자 규칙(텍스트 문자가 패턴에서 마지막으로 나오는 위치로 정렬, 없으면 m칸 이동) ② 좋은 접미사 규칙(이미 일치한 접미사가 패턴 안에 다시 나오는 위치로 이동) 중 큰 값만큼 건너뜁니다. 알파벳이 크고 패턴이 길면 평균 O(n/m)으로 텍스트 일부를 아예 보지 않습니다. 호스풀은 창의 마지막 문자에 대한 나쁜 문자 표만 쓰는 단순화판입니다."
  ],
  [
   "라빈-카프의 롤링 해시 원리와 최악 시간은?",
   "창의 해시 h=∑ s[i]·b^(m-1-i) mod q를 한 칸 밀 때 맨 앞 문자 항을 빼고 b를 곱한 뒤 새 문자를 더해 O(1)에 갱신합니다. 해시가 같을 때만 실제 비교하므로 기대 O(n+m)이지만, 가짜 일치(spurious hit)가 많으면 최악 O(nm)입니다. 같은 길이 여러 패턴, 표절 탐지, rsync식 블록 탐색에 강합니다."
  ],
  [
   "Z 알고리즘의 Z 배열과 패턴 매칭 활용법은?",
   "Z[i]는 S와 S[i:]의 최장 공통 접두사 길이입니다. 지금까지 가장 오른쪽까지 뻗은 구간 [l, r)을 재사용해 O(n)에 계산합니다. P + 구분자 + T를 만들고 Z[i] ≥ m인 위치가 매치이며, KMP와 같은 O(n+m)이지만 구현과 증명이 직관적입니다."
  ],
  [
   "정규식 ReDoS의 원인과 대책은?",
   "백트래킹 엔진(PCRE, 파이썬 re, 자바)은 (a+)+$ 같은 중첩·중복 수량자에서 분할 경우의 수를 모두 시도해 지수 시간이 됩니다. 2019년 7월 2일 Cloudflare는 WAF 규칙의 .*(?:.*=.*) 때문에 CPU가 포화되어 27분간 장애를 겪었습니다. 대책은 ① RE2·Go regexp·Rust regex 같은 오토마타 기반 선형 시간 엔진 ② 원자 그룹·소유 수량자(파이썬 3.11+) ③ 입력 길이·시간 제한 ④ 패턴 정적 검사입니다."
  ]
 ],
 "notes": "## 1. 문제 정의\n- 텍스트 T(길이 n)에서 패턴 P(길이 m)가 나오는 모든 위치를 찾는 문제. 알파벳 크기 σ.\n- 단순 매칭은 불일치 시 1칸만 밀고 처음부터 다시 비교 → 최악 Θ(nm). 개선 아이디어는 두 갈래다.\n  - 패턴 전처리로 \"이미 본 정보 재사용\": KMP, Z, 보이어-무어\n  - 해시로 \"비교 자체를 줄임\": 라빈-카프\n- 텍스트를 전처리하는 방법(접미사 배열·FM 인덱스)은 다음 주제(문자열 색인)에서 다룬다.\n\n## 2. KMP: 실패 함수와 O(n+m) 증명\n- π[q] = P[0..q]의 진접두사이면서 접미사인 것 중 최장 길이. 불일치 시 k ← π[k-1]로 패턴만 당기고 텍스트 포인터 i는 절대 뒤로 가지 않는다.\n- 정당성: P[0..k-1]이 T의 현재 접미사와 일치할 때, 다음 후보 정렬은 \"P[0..k-1]의 경계(border)\" 길이뿐이며 π가 그중 최장을 주므로 건너뛴 위치에는 매치가 없다.\n- 복잡도(포텐셜 논증): k는 문자당 최대 +1, 실패 링크마다 ≥ 1 감소, k ≥ 0 → 실패 링크 총횟수 ≤ n. 비교 ≤ 2n, 전처리 ≤ 2m.\n\n~~~python\ndef prefix_function(p):\n    pi, k = [0] * len(p), 0\n    for q in range(1, len(p)):\n        while k > 0 and p[k] != p[q]:\n            k = pi[k - 1]\n        if p[k] == p[q]:\n            k += 1\n        pi[q] = k\n    return pi\n\ndef kmp(t, p):\n    pi, k, hits, cmp = prefix_function(p), 0, [], 0\n    for i, c in enumerate(t):\n        while k > 0 and p[k] != c:\n            cmp += 1; k = pi[k - 1]\n        cmp += 1\n        if p[k] == c:\n            k += 1\n        if k == len(p):\n            hits.append(i - len(p) + 1); k = pi[k - 1]\n    return hits, cmp\n\ndef naive(t, p):\n    hits, cmp = [], 0\n    for s in range(len(t) - len(p) + 1):\n        j = 0\n        while j < len(p):\n            cmp += 1\n            if t[s + j] != p[j]:\n                break\n            j += 1\n        if j == len(p):\n            hits.append(s)\n    return hits, cmp\n\nprint(prefix_function(\"ababaca\"))   # → [0, 0, 1, 2, 3, 0, 1]\nt, p = \"a\" * 1000, \"a\" * 9 + \"b\"    # 최악 입력\nprint(naive(t, p)[1], kmp(t, p)[1])  # → 9910 1991\nimport random\nrandom.seed(1)\nfor _ in range(300):\n    T = \"\".join(random.choice(\"ab\") for _ in range(60))\n    P = \"\".join(random.choice(\"ab\") for _ in range(random.randint(1, 5)))\n    assert kmp(T, P)[0] == naive(T, P)[0]\nprint(\"KMP = 브루트포스 (300회)\")    # → KMP = 브루트포스 (300회)\n~~~\n\n## 3. 보이어-무어와 호스풀\n- 오른쪽→왼쪽 비교. 불일치 시 나쁜 문자 규칙과 좋은 접미사 규칙 중 큰 값만큼 이동. 최선·평균 O(n/m)(서브선형).\n- 원조 BM은 모든 출현을 찾을 때 최악 O(nm), 갈릴(Galil) 규칙을 더하면 O(n+m). 호스풀은 창의 마지막 문자 기준 이동표 하나만 써서 구현이 짧고 실무 평균 성능이 좋다.\n\n~~~python\ndef horspool(t, p):\n    m = len(p)\n    shift = {c: m - 1 - i for i, c in enumerate(p[:-1])}   # 없으면 m칸\n    s, hits, trace = 0, [], []\n    while s <= len(t) - m:\n        j = m - 1\n        while j >= 0 and t[s + j] == p[j]:\n            j -= 1\n        if j < 0:\n            hits.append(s)\n        trace.append((s, t[s + m - 1]))\n        s += shift.get(t[s + m - 1], m)\n    return hits, trace\n\nhits, trace = horspool(\"HERE IS A SIMPLE EXAMPLE\", \"EXAMPLE\")\nprint(hits)    # → [17]\nprint(trace)   # → [(0, 'S'), (7, 'P'), (9, 'E'), (15, 'P'), (17, 'E')]\n~~~\n- 24자 텍스트에서 창을 5번만 놓는다(단순 매칭은 18번). S는 패턴에 없어 7칸 점프.\n\n## 4. 라빈-카프와 Z 알고리즘\n\n~~~python\ndef rabin_karp(t, p, b=256, q=1_000_003):\n    n, m = len(t), len(p)\n    h, hp, ht = pow(b, m - 1, q), 0, 0\n    for i in range(m):\n        hp = (hp * b + ord(p[i])) % q\n        ht = (ht * b + ord(t[i])) % q\n    hits, spurious = [], 0\n    for s in range(n - m + 1):\n        if hp == ht:\n            if t[s:s + m] == p: hits.append(s)\n            else: spurious += 1\n        if s < n - m:\n            ht = ((ht - ord(t[s]) * h) * b + ord(t[s + m])) % q\n    return hits, spurious\n\ndef z_array(s):\n    n, l, r = len(s), 0, 0\n    z = [0] * n\n    for i in range(1, n):\n        if i < r:\n            z[i] = min(r - i, z[i - l])\n        while i + z[i] < n and s[z[i]] == s[i + z[i]]:\n            z[i] += 1\n        if i + z[i] > r:\n            l, r = i, i + z[i]\n    z[0] = n\n    return z\n\nT = \"abracadabra cadabra\"\nprint(rabin_karp(T, \"abra\"))         # → ([0, 7, 15], 0)\nprint(rabin_karp(T, \"abra\", q=13))   # → ([0, 7, 15], 1)  작은 q → 가짜 일치\nprint(z_array(\"aabcaabxaaaz\"))       # → [12, 1, 0, 0, 3, 1, 0, 0, 2, 2, 1, 0]\nz = z_array(\"abra\" + \"\\0\" + T)\nprint([i - 5 for i in range(5, len(z)) if z[i] >= 4])   # → [0, 7, 15]\n~~~\n\n## 5. 비교표\n| 알고리즘 | 전처리 | 탐색 최악 | 평균·최선 | 강점 |\n|---|---|---|---|---|\n| 단순 | 없음 | O(nm) | 평균 O(n) (무작위 텍스트) | 짧은 패턴, 구현 0 |\n| KMP | O(m) | O(n+m) | O(n) | 스트림(역방향 이동 없음) |\n| 보이어-무어 | O(m+σ) | O(nm), 갈릴 규칙 O(n+m) | O(n/m) | 큰 알파벳·긴 패턴 |\n| 호스풀 | O(m+σ) | O(nm) | O(n/m) | 짧은 구현, 실무 평균 |\n| 라빈-카프 | O(m) | O(nm) | 기대 O(n+m) | 다중 패턴·2차원 |\n| Z | 없음(결합 문자열) | O(n+m) | O(n+m) | 직관적 증명 |\n\n## 6. 정규식 엔진과 ReDoS\n- 톰프슨 NFA 시뮬레이션 O(nm), 부분집합 구성 DFA는 탐색 O(n)이지만 상태 수 최대 2^m(지연 생성으로 완화). RE2·Go·Rust regex가 이 계열이라 선형 시간을 보장한다.\n- 백트래킹 엔진(PCRE·파이썬 re·자바)은 역참조·전후방 탐색을 지원하는 대신 최악 지수 시간이다. 2019-07-02 Cloudflare 장애는 .*(?:.*=.*) 패턴의 파국적 백트래킹으로 CPU가 100% 가까이 치솟아 27분간 이어졌다.\n\n~~~python\nimport re, time\ndef run(rx, n):\n    s = \"a\" * n + \"b\"\n    t0 = time.perf_counter(); rx.match(s)\n    return time.perf_counter() - t0\nevil = re.compile(r\"(a+)+$\")      # 중첩 수량자\nsafe = re.compile(r\"(a++)+$\")     # 소유 수량자(3.11+): 되돌아가지 않음\nt16, t20 = run(evil, 16), run(evil, 20)\nassert t20 > 4 * t16              # n이 4 늘면 대략 16배(2^n)\nassert run(safe, 100_000) < 1.0\nprint(\"지수 증가 확인, 소유 수량자는 선형\")   # → 지수 증가 확인, 소유 수량자는 선형\n~~~\n\n## 7. 실무 연결·최신 동향\n- GNU grep: 고정 문자열은 보이어-무어 계열로 후보를 거르고 DFA로 확인. ripgrep: Rust regex(유한 오토마타, 선형 시간)와 SIMD 리터럴 선필터.\n- CPython str.find: 호스풀 변형을 쓰다가 3.10부터 긴 문자열에서는 크로슈모어-페랭 투웨이(Two-Way) 알고리즘을 섞어 2차 시간을 피한다.\n- WAF·로그 파이프라인·쿠버네티스 Admission 정책에 사용자 정규식을 받는다면 선형 엔진이나 시간 제한이 필수다.\n\n> 기술사 포인트: \"왜 O(n+m)인가\"를 포텐셜(일치 길이 k의 증감) 논증으로 쓰고, 실패 함수 표를 직접 채워 보이면 고득점이다. 실무 선택은 단일 패턴 → 호스풀/투웨이, 다중 패턴 → 아호-코라식, 사용자 정규식 → 선형 엔진으로 정리한다.",
 "sum": "단순 매칭 O(nm)의 낭비를 KMP·Z는 패턴의 경계 정보로 없애 O(n+m)을 보장하고, 보이어-무어·호스풀은 오른쪽부터 비교해 평균 O(n/m)으로 건너뛰며, 라빈-카프는 롤링 해시로 기대 O(n+m)을 얻습니다. 정규식은 오토마타 엔진이 선형을 보장하고 백트래킹 엔진은 ReDoS 위험이 있어 실무에서 엔진 선택과 시간 제한이 중요합니다.",
 "essay": {
  "q": "문자열 매칭 알고리즘에 대하여 가. KMP 실패 함수의 정의와 패턴 \"ababaca\"의 실패 함수 계산 과정 나. KMP·보이어-무어·라빈-카프의 원리와 복잡도 비교 다. 정규식 ReDoS의 발생 원리와 대응 방안을 설명하시오.",
  "intro": "문자열 매칭은 grep·IDS·WAF·DNA 분석의 핵심 연산이며, 단순 매칭 O(nm)의 낭비를 어떻게 없애느냐로 알고리즘이 갈린다.",
  "body": [
   "KMP: π[q]=진접두사이자 접미사인 최장 길이, ababaca → 0,0,1,2,3,0,1 계산 추적, 포텐셜 논증으로 O(n+m)",
   "보이어-무어: 오른쪽→왼쪽 비교, 나쁜 문자·좋은 접미사 규칙, 평균 O(n/m), 호스풀 단순화",
   "라빈-카프: 롤링 해시 O(1) 갱신, 기대 O(n+m)·최악 O(nm), 다중 패턴, 비교표",
   "ReDoS: 백트래킹 엔진의 지수 폭발((a+)+$), Cloudflare 2019 사례, RE2·Rust regex 선형 엔진·소유 수량자·시간 제한"
  ],
  "concl": "단일 패턴은 호스풀·투웨이, 다중 패턴은 아호-코라식, 외부 입력 정규식은 선형 엔진을 표준으로 삼아야 성능과 가용성을 함께 지킬 수 있다.",
  "kw": [
   "실패 함수",
   "O(n+m)",
   "포텐셜",
   "나쁜 문자",
   "좋은 접미사",
   "롤링 해시",
   "가짜 일치",
   "ReDoS",
   "선형 시간 엔진"
  ]
 },
 "rel": [
  "ap-string-index",
  "fd-hashing",
  "ap-compression"
 ]
},
{
 "id": "ap-string-index",
 "s": "ap",
 "area": "문자열·압축",
 "title": "문자열 색인: 트라이·접미사 배열·아호-코라식",
 "kw": [
  "트라이",
  "압축 트라이",
  "아호-코라식",
  "실패 링크",
  "접미사 배열",
  "LCP",
  "BWT·FM 인덱스",
  "역색인"
 ],
 "cues": [
  [
   "패턴 전처리 방식과 텍스트 색인 방식은 언제 각각 유리한가?",
   "KMP·보이어-무어처럼 패턴을 전처리하면 질의마다 텍스트 전체 O(n)을 훑어야 합니다. 텍스트가 고정이고 질의가 많으면(검색 엔진, 유전체) 접미사 배열·FM 인덱스로 텍스트를 한 번 색인해 질의를 O(m log n) 또는 O(m)으로 줄입니다. 반대로 패턴 집합이 고정이고 텍스트가 흘러오면(IDS) 아호-코라식처럼 패턴 쪽을 오토마타로 만듭니다."
  ],
  [
   "아호-코라식의 세 요소와 시간 복잡도는?",
   "① goto: 패턴들로 만든 트라이 ② fail: 현재 문자열의 가장 긴 진접미사이면서 트라이에 있는 노드(BFS로 계산, KMP 실패 함수의 일반화) ③ output: 그 노드에서 끝나는 패턴(실패 링크 따라 합침)입니다. 패턴 총길이 m, 텍스트 n, 출현 수 z일 때 O(n + m + z)이며 패턴 개수와 무관하게 텍스트를 한 번만 훑습니다."
  ],
  [
   "접미사 배열과 LCP 배열의 정의, 구축 복잡도는?",
   "접미사 배열 SA는 모든 접미사를 사전순 정렬한 시작 위치 배열이고, LCP[i]는 SA[i-1]과 SA[i] 접미사의 최장 공통 접두사 길이입니다. 접두사 배가(prefix doubling)는 정렬 비교로 O(n log² n), 기수 정렬로 O(n log n)이며 SA-IS는 O(n)입니다. LCP는 카사이 알고리즘으로 O(n)에 구합니다."
  ],
  [
   "접미사 배열로 풀 수 있는 대표 문제 세 가지는?",
   "① 패턴 검색: SA 위 이진 탐색으로 O(m log n), 출현 수는 범위 크기 ② 최장 반복 부분 문자열: max LCP ③ 서로 다른 부분 문자열 수: n(n+1)/2 - ∑LCP입니다. banana에서 SA=[5,3,1,0,4,2], LCP=[0,1,3,0,0,2]이므로 최장 반복은 ana, 서로 다른 부분 문자열은 21-6=15개입니다."
  ],
  [
   "BWT와 FM 인덱스의 역방향 탐색 원리는?",
   "BWT는 T$의 모든 회전을 정렬한 행렬의 마지막 열 L이며 BWT[i]=T[SA[i]-1]입니다. C[c](c보다 작은 문자 수)와 Occ(c, i)(L[0..i)의 c 개수)로 패턴을 뒤에서부터 한 글자씩 범위 [lo, hi)를 좁히면 O(m)에 출현 수를 셉니다. 같은 문자가 몰려 압축이 잘 되므로 인간 유전체 같은 대용량 텍스트를 원문보다 작은 색인으로 검색합니다(BWA·Bowtie)."
  ],
  [
   "검색 엔진 역색인의 구조와 편집 거리(퍼지) 검색 방법은?",
   "역색인은 단어 → 문서 ID 정렬 목록(포스팅 리스트)이며, AND 질의는 정렬 목록 병합 교집합 O(|A|+|B|)와 스킵 포인터로 처리하고 델타+가변 길이 부호로 압축합니다. 퍼지 검색은 레벤슈타인 오토마타(루씬 퍼지 질의), BK-트리, n-그램 후보 필터 후 편집 거리 검증 방식을 씁니다."
  ]
 ],
 "notes": "## 1. 개념: 무엇을 전처리하는가\n| 구조 | 구축 | 질의 | 공간 | 대표 용도 |\n|---|---|---|---|---|\n| 트라이 | O(∑|Pᵢ|) | O(m) | 노드×σ (해시 자식이면 작음) | 자동완성, 사전 |\n| 압축 트라이(래딕스) | O(∑|Pᵢ|) | O(m) | 노드 ≤ 2k | IP 최장 접두사 일치, 라우팅 표 |\n| 아호-코라식 | O(m·σ) 또는 O(m) | O(n + z) | O(m) | IDS·백신 다중 패턴 |\n| 접미사 트리 | O(n) (우코넨) | O(m + z) | 20n 바이트 이상 | 이론적 최적, 메모리 큼 |\n| 접미사 배열 + LCP | O(n log n), SA-IS O(n) | O(m log n) | 4n~8n 바이트 | 반복 탐지, 압축 |\n| FM 인덱스 | O(n) (SA 경유) | O(m) 출현 수 | 원문보다 작을 수 있음 | 유전체 정렬 |\n| 역색인 | O(전체 토큰) | 포스팅 병합 | 압축 포스팅 | 검색 엔진 |\n- 트라이·래딕스 트리의 구조 자체는 자료구조 노트를 참고하고, 여기서는 탐색 비용과 선택 기준에 집중한다.\n\n## 2. 아호-코라식: KMP의 다중 패턴 일반화\n- goto(트라이) + fail(가장 긴 진접미사 노드, BFS 순서로 계산) + output(실패 링크로 출력 합치기).\n- 텍스트 포인터는 뒤로 가지 않고, 깊이가 문자당 최대 +1, 실패 링크마다 감소 → 실패 이동 총합 ≤ n. 출력 z개까지 O(n + m + z).\n- 실패 링크를 미리 펼쳐 완전 DFA로 만들면 문자당 정확히 1번 전이(구축 O(mσ)) — Snort·Suricata 같은 IDS가 쓰는 형태.\n\n~~~python\nfrom collections import deque\nimport random\n\ndef build(patterns):\n    goto, fail, out = [{}], [0], [[]]\n    for p in patterns:\n        s = 0\n        for c in p:\n            if c not in goto[s]:\n                goto.append({}); fail.append(0); out.append([])\n                goto[s][c] = len(goto) - 1\n            s = goto[s][c]\n        out[s].append(p)\n    q = deque(goto[0].values())\n    while q:                          # BFS: 얕은 노드의 fail이 먼저 확정\n        r = q.popleft()\n        for c, u in goto[r].items():\n            q.append(u)\n            f = fail[r]\n            while f and c not in goto[f]:\n                f = fail[f]\n            fail[u] = goto[f].get(c, 0)\n            out[u] = out[u] + out[fail[u]]\n    return goto, fail, out\n\ndef search(text, ac):\n    goto, fail, out = ac\n    s, res = 0, []\n    for i, c in enumerate(text):\n        while s and c not in goto[s]:\n            s = fail[s]\n        s = goto[s].get(c, 0)\n        res += [(i - len(p) + 1, p) for p in out[s]]\n    return res\n\nprint(search(\"ushers\", build([\"he\", \"she\", \"his\", \"hers\"])))\n# → [(1, 'she'), (2, 'he'), (2, 'hers')]\nrandom.seed(3)\nfor _ in range(200):\n    pats = list({\"\".join(random.choice(\"ab\") for _ in range(random.randint(1, 4))) for _ in range(5)})\n    T = \"\".join(random.choice(\"ab\") for _ in range(40))\n    brute = sorted((i, p) for p in pats for i in range(len(T)) if T.startswith(p, i))\n    assert sorted(search(T, build(pats))) == brute\nprint(\"아호-코라식 = 브루트포스\")   # → 아호-코라식 = 브루트포스\n~~~\n\n## 3. 접미사 배열과 LCP\n- 접두사 배가: 길이 k 순위 쌍 (rank[i], rank[i+k])로 정렬하면 길이 2k 순위를 얻는다. log n 라운드 × 정렬.\n- 카사이: 텍스트 순서로 i를 돌면 LCP가 많아야 1씩 줄어드는 성질(h ≥ 이전-1)로 전체 O(n).\n\n~~~python\nfrom bisect import bisect_left, bisect_right\n\ndef suffix_array(s):\n    n, k = len(s), 1\n    rank, sa = [ord(c) for c in s], list(range(n))\n    while True:\n        key = lambda i: (rank[i], rank[i + k] if i + k < n else -1)\n        sa.sort(key=key)\n        new = [0] * n\n        for a, b in zip(sa, sa[1:]):\n            new[b] = new[a] + (key(a) != key(b))\n        rank = new\n        if rank[sa[-1]] == n - 1:\n            return sa\n        k *= 2\n\ndef kasai(s, sa):\n    n, h = len(s), 0\n    rank, lcp = [0] * n, [0] * n\n    for i, p in enumerate(sa):\n        rank[p] = i\n    for i in range(n):\n        if rank[i] > 0:\n            j = sa[rank[i] - 1]\n            while i + h < n and j + h < n and s[i + h] == s[j + h]:\n                h += 1\n            lcp[rank[i]] = h\n            h = max(h - 1, 0)\n        else:\n            h = 0\n    return lcp\n\ns = \"banana\"\nsa = suffix_array(s); lcp = kasai(s, sa)\nprint(sa, lcp)                                  # → [5, 3, 1, 0, 4, 2] [0, 1, 3, 0, 0, 2]\nbest = max(range(len(s)), key=lambda i: lcp[i])\nprint(s[sa[best]:sa[best] + lcp[best]])        # → ana  (최장 반복)\nprint(len(s) * (len(s) + 1) // 2 - sum(lcp))   # → 15   (서로 다른 부분 문자열)\nkey = lambda i: s[i:i + 3]\nprint(bisect_right(sa, \"ana\", key=key) - bisect_left(sa, \"ana\", key=key))  # → 2\nassert sa == sorted(range(len(s)), key=lambda i: s[i:])\n~~~\n\n## 4. BWT와 FM 인덱스\n- L = BWT(T$), F = 정렬된 L. LF 사상 LF(i) = C[L[i]] + Occ(L[i], i)는 \"한 글자 앞 접미사의 행\"을 준다 → 역변환과 역방향 탐색이 모두 이 한 식으로 된다.\n- 실제 구현은 Occ를 블록마다 표본으로 저장하고 웨이블릿 트리로 O(1)~O(log σ)에 답한다.\n\n~~~python\ndef bwt(s):                           # s는 '$'로 끝남\n    sa = sorted(range(len(s)), key=lambda i: s[i:])\n    return \"\".join(s[i - 1] for i in sa)\n\ndef fm(L):\n    C, tot = {}, 0\n    for c in sorted(set(L)):\n        C[c] = tot; tot += L.count(c)\n    occ = lambda c, i: L[:i].count(c)  # 교육용 O(n); 실제는 표본 표\n    return C, occ\n\ndef count(L, p):\n    C, occ = fm(L)\n    lo, hi = 0, len(L)\n    for c in reversed(p):              # 뒤에서부터 범위 축소\n        if c not in C:\n            return 0\n        lo, hi = C[c] + occ(c, lo), C[c] + occ(c, hi)\n        if lo >= hi:\n            return 0\n    return hi - lo\n\ndef inverse(L):\n    C, occ = fm(L)\n    r, out = 0, []\n    for _ in range(len(L)):\n        out.append(L[r]); r = C[L[r]] + occ(L[r], r)\n    t = \"\".join(reversed(out))\n    return t[1:] + t[0]\n\nL = bwt(\"banana$\")\nprint(L, count(L, \"ana\"), count(L, \"nab\"))   # → annb$aa 2 0\nprint(inverse(L))                             # → banana$\n~~~\n\n## 5. 역색인과 편집 거리 검색\n- 역색인: 단어 → 정렬된 문서 ID 포스팅. AND는 병합 교집합 O(|A|+|B|), 길이 차가 크면 갤로핑(지수 탐색) O(|A| log |B|). 델타 + 가변 길이 정수 부호로 압축.\n- 루씬(엘라스틱서치·오픈서치)은 용어 사전을 FST(유한 상태 변환기)로 압축하고, 퍼지 질의를 레벤슈타인 오토마타로 처리한다. 순위는 BM25.\n- 편집 거리 검색: BK-트리(삼각 부등식 가지치기), n-그램 후보 필터 → DP 편집 거리 검증.\n\n## 6. 실무 연결\n- 보안: IDS 시그니처 수천 개를 아호-코라식(또는 SIMD 기반 다중 패턴 엔진)으로 한 번에 스캔. 백신의 시그니처 탐색도 같은 구조.\n- 생명정보: BWA·Bowtie가 FM 인덱스로 짧은 서열을 참조 유전체에 정렬.\n- 압축: bzip2의 BWT, LZ77 최장 일치 탐색에 접미사 배열 활용. 로그 플랫폼의 전문 검색은 역색인.\n\n> 기술사 포인트: \"고정된 쪽을 전처리한다\"는 원칙(패턴 고정 → 아호-코라식, 텍스트 고정 → 접미사 배열·FM 인덱스, 문서 집합 → 역색인)으로 답안을 구성하고, banana 예시로 SA·LCP·BWT 표를 직접 그리면 설득력이 크다.",
 "sum": "아호-코라식은 KMP 실패 함수를 트라이로 일반화해 여러 패턴을 O(n+m+z)에 한 번에 찾고, 접미사 배열·LCP는 텍스트를 색인해 검색·반복 탐지·부분 문자열 계산을 지원합니다. BWT·FM 인덱스는 LF 사상으로 원문보다 작은 색인에서 O(m) 검색을 하며, 검색 엔진은 역색인과 오토마타로 대규모·퍼지 검색을 처리합니다.",
 "essay": {
  "q": "문자열 색인에 대하여 가. 아호-코라식 알고리즘의 구성(goto·fail·output)과 패턴 {he, she, his, hers}로 텍스트 ushers를 탐색하는 과정 나. 접미사 배열과 LCP 배열의 구축 및 활용(문자열 banana 예시) 다. BWT·FM 인덱스와 역색인의 실무 적용을 설명하시오.",
  "intro": "패턴이 고정이면 패턴을, 텍스트가 고정이면 텍스트를 전처리해 반복 질의 비용을 줄이는 것이 문자열 색인의 핵심이다.",
  "body": [
   "아호-코라식: 트라이·BFS 실패 링크·출력 합치기, ushers 추적(she@1, he@2, hers@2), O(n+m+z)와 IDS 적용",
   "접미사 배열: 접두사 배가 O(n log n)·SA-IS O(n), 카사이 LCP O(n), banana SA=[5,3,1,0,4,2], 검색 O(m log n)",
   "BWT·FM 인덱스: 마지막 열, LF 사상, 역방향 탐색 O(m), 유전체 정렬(BWA·Bowtie)",
   "역색인: 포스팅 병합 교집합, 압축, FST·레벤슈타인 오토마타, 구조 비교표"
  ],
  "concl": "데이터의 변경 빈도와 질의 패턴을 기준으로 색인을 선택해야 하며, 대용량에서는 압축 색인(FM)과 오토마타 기반 검색이 메모리와 지연을 함께 줄인다.",
  "kw": [
   "트라이",
   "실패 링크",
   "O(n+m+z)",
   "접미사 배열",
   "LCP",
   "카사이",
   "BWT",
   "LF 사상",
   "역색인"
  ]
 },
 "rel": [
  "ap-string-match",
  "ap-compression",
  "dt-dp-classic"
 ]
},
{
 "id": "ap-compression",
 "s": "ap",
 "area": "문자열·압축",
 "title": "압축 알고리즘",
 "kw": [
  "엔트로피",
  "허프만",
  "산술 부호",
  "ANS",
  "LZ77",
  "LZW",
  "DEFLATE",
  "BWT"
 ],
 "cues": [
  [
   "무손실 압축의 이론적 하한과 \"모든 입력을 줄이는 압축기\"가 불가능한 이유는?",
   "샤논의 원천 부호화 정리에 따라 기호당 평균 부호 길이는 엔트로피 H = -∑ pᵢ log₂ pᵢ 보다 작을 수 없습니다. 또 길이 n비트 문자열은 2ⁿ개인데 그보다 짧은 문자열은 2ⁿ-1개뿐이므로(비둘기집 원리) 어떤 무손실 압축기도 일부 입력은 늘립니다. 그래서 암호문·이미 압축된 데이터·무작위 데이터는 압축되지 않습니다."
  ],
  [
   "허프만 부호의 한계와 산술 부호·ANS가 이를 극복하는 방법은?",
   "허프만은 기호마다 정수 비트를 배정하므로 평균 길이가 H 이상 H+1 미만이고, p=0.9처럼 치우친 분포에서도 최소 1비트를 씁니다. 산술 부호는 메시지 전체를 [0,1) 구간 하나로 표현해 H에 거의 근접하고, ANS(비대칭 숫자 체계)는 정수 상태 하나에 확률을 반영해 산술 부호 수준의 압축률을 표 조회 기반 속도로 냅니다. zstd의 FSE가 표 기반 ANS(tANS)입니다."
  ],
  [
   "LZ77·LZ78·LZW의 차이는?",
   "LZ77은 슬라이딩 창 안의 이전 출현을 (거리, 길이, 다음 문자)로 가리키며 DEFLATE·zstd·LZ4의 기반입니다. LZ78은 명시적 사전에 구문을 추가해 (사전 번호, 문자)를 출력하고, LZW는 사전을 256개 단일 문자로 초기화해 사전 번호만 출력하는 변형으로 GIF·유닉스 compress에서 쓰였습니다. 복원기는 같은 규칙으로 사전을 재구성하므로 사전을 전송하지 않습니다."
  ],
  [
   "DEFLATE·bzip2·xz·zstd의 구조를 비교하면?",
   "DEFLATE(gzip·zip·PNG)는 32KiB 창 LZ77 + 허프만이고, bzip2는 블록 단위 BWT + MTF + RLE + 허프만입니다. xz(LZMA2)는 큰 창 LZ77 + 문맥 모델 기반 범위(산술) 부호라 압축률이 높지만 느리며, zstd는 LZ77 + 리터럴 허프만(Huff0) + 시퀀스 FSE(tANS)로 수준 조절 폭이 넓고 복원이 빠릅니다. LZ4는 엔트로피 부호 단계 없이 LZ77만 써서 복원이 매우 빠릅니다."
  ],
  [
   "사전(dictionary) 압축이 작은 데이터에서 효과적인 이유는?",
   "LZ 계열은 앞서 나온 데이터를 참조해야 하는데 수백 바이트짜리 메시지는 참조할 \"과거\"가 없습니다. 같은 종류 샘플로 학습한 사전을 압축·복원 양쪽이 미리 공유하면 첫 바이트부터 반복을 찾을 수 있습니다. zstd --train, zlib의 zdict, brotli의 내장 정적 사전이 예이며, 사전은 데이터 종류마다 따로 만들어야 합니다."
  ],
  [
   "압축과 암호화를 함께 쓸 때의 보안 위험과 손실 압축의 핵심 단계는?",
   "CRIME·BREACH 공격은 비밀값과 공격자 입력이 같은 압축 문맥에 있을 때 압축된 길이 변화로 비밀을 추측하므로, TLS 압축은 비활성화하고 응답 압축 시 비밀 토큰을 무작위화해야 합니다. 손실 압축(JPEG)은 ① 색 공간 변환·크로마 서브샘플링 ② 8×8 DCT ③ 양자화(정보 손실 지점) ④ 지그재그·RLE·허프만 순이며, 음성·영상은 MDCT와 움직임 보상을 씁니다."
  ]
 ],
 "notes": "## 1. 정보 엔트로피와 무손실 하한\n- 엔트로피 H = -∑ pᵢ log₂ pᵢ (비트/기호). 샤논의 원천 부호화 정리: 평균 부호 길이 ≥ H. 크래프트 부등식 ∑ 2^(-lᵢ) ≤ 1은 접두어 부호의 존재 조건.\n- 비둘기집 원리: n비트 문자열 2ⁿ개를 그보다 짧은 2ⁿ-1개 문자열로 1:1 대응시킬 수 없다 → 어떤 압축기든 일부 입력은 커진다.\n- 압축 = 모델링(확률 추정: 문맥, 반복) + 부호화(확률 → 비트). 모델이 좋을수록 H 자체가 낮아진다.\n\n~~~python\nimport heapq, math, random, zlib\nfrom collections import Counter\n\ndef huffman_lengths(freq):\n    heap = [(f, i, {s: 0}) for i, (s, f) in enumerate(freq.items())]\n    heapq.heapify(heap); uid = len(heap)\n    while len(heap) > 1:\n        f1, _, a = heapq.heappop(heap); f2, _, b = heapq.heappop(heap)\n        heapq.heappush(heap, (f1 + f2, uid, {s: d + 1 for s, d in {**a, **b}.items()}))\n        uid += 1\n    return heap[0][2]\n\ntext = \"ABRACADABRA\"\nfreq = Counter(text); n = len(text)\nH = -sum(f / n * math.log2(f / n) for f in freq.values())\nL = huffman_lengths(freq)\navg = sum(freq[s] * L[s] for s in freq) / n\nprint(round(H, 3), round(avg, 3))               # → 2.04 2.091\nprint(sum(2 ** -l for l in L.values()))          # → 1.0  (크래프트 등호: 완전한 접두어 부호)\nrandom.seed(0)\nnoise = random.randbytes(10_000)\nprint(len(zlib.compress(noise, 9)) > len(noise))  # → True  (무작위 데이터는 오히려 커짐)\n~~~\n\n## 2. 엔트로피 부호: 허프만 → 산술 부호 → ANS\n| 방식 | 압축률 | 속도 | 특징·사용처 |\n|---|---|---|---|\n| 허프만 | H ≤ 평균 < H+1 | 빠름(표 조회) | 정수 비트 한계, DEFLATE·JPEG |\n| 산술/범위 부호 | H에 근접 | 느림(곱셈·나눗셈) | 적응형 문맥 모델, LZMA·CABAC(H.264) |\n| ANS (rANS·tANS) | H에 근접 | 허프만급 | 상태 정수 하나, LIFO, zstd FSE |\n- ANS(Jarek Duda): 상태 x에 기호 s를 넣으면 x' ≈ x/pₛ, 즉 log₂ x가 정확히 -log₂ pₛ 비트씩 늘어난다. 부호화는 역순, 복원은 정순(스택처럼 동작).\n\n~~~python\nimport math, random\nrandom.seed(42)\nmsg = \"\".join(random.choices(\"AB\", weights=[9, 1], k=1000))   # p(A)≈0.9\nfreq = {s: msg.count(s) for s in \"AB\"}; M = len(msg)\ncum = {\"A\": 0, \"B\": freq[\"A\"]}\n\ndef rans_encode(msg):\n    x = 1\n    for s in reversed(msg):                    # 역순으로 쌓는다\n        f = freq[s]\n        x = (x // f) * M + cum[s] + x % f\n    return x\n\ndef rans_decode(x, n):\n    out = []\n    for _ in range(n):\n        slot = x % M\n        s = \"A\" if slot < cum[\"B\"] else \"B\"\n        x = freq[s] * (x // M) + slot - cum[s]\n        out.append(s)\n    return \"\".join(out)\n\nx = rans_encode(msg)\nH = -sum(f / M * math.log2(f / M) for f in freq.values())\nprint(freq, round(M * H), x.bit_length())  # → {'A': 892, 'B': 108} 494 501\nprint(\"허프만 최소:\", M, \"비트\")            # → 허프만 최소: 1000 비트\nassert rans_decode(x, M) == msg\n~~~\n- 1000기호를 501비트로 표현: 정보량 494비트 + 초기 상태·내림 오버헤드 몇 비트. 허프만은 기호당 1비트가 하한이라 1000비트.\n- 실제 rANS는 M=2^k로 두고 x를 일정 구간에 유지하도록 하위 비트를 바이트 단위로 내보낸다(재정규화). tANS는 이 전이를 표로 미리 계산한 형태다.\n\n## 3. 사전 기반: LZ77·LZ78·LZW\n\n~~~python\ndef lz77(s, window=16):\n    i, out = 0, []\n    while i < len(s):\n        off, ln = 0, 0\n        for j in range(max(0, i - window), i):\n            k = 0\n            while i + k < len(s) - 1 and s[j + k] == s[i + k]:\n                k += 1                      # 겹침 허용 → 반복 길이 표현\n            if k > ln:\n                off, ln = i - j, k\n        out.append((off, ln, s[i + ln])); i += ln + 1\n    return out\n\ndef lz77_decode(tokens):\n    out = []\n    for off, ln, c in tokens:\n        for _ in range(ln):\n            out.append(out[-off])\n        out.append(c)\n    return \"\".join(out)\n\ndef lzw(s):\n    d, w, out = {chr(i): i for i in range(256)}, \"\", []\n    for c in s:\n        if w + c in d:\n            w += c\n        else:\n            out.append(d[w]); d[w + c] = len(d); w = c\n    return out + [d[w]]\n\ndef lzw_decode(codes):\n    d = {i: chr(i) for i in range(256)}\n    w = d[codes[0]]; out = [w]\n    for k in codes[1:]:\n        e = d[k] if k in d else w + w[0]     # 아직 없는 코드(cScSc) 특수 경우\n        out.append(e); d[len(d)] = w + e[0]; w = e\n    return \"\".join(out)\n\nt = lz77(\"abababababX\")\nprint(t)                       # → [(0, 0, 'a'), (0, 0, 'b'), (2, 8, 'X')]\nassert lz77_decode(t) == \"abababababX\"\ns = \"TOBEORNOTTOBEORTOBEORNOT\"\nc = lzw(s)\nprint(len(s), len(c), c[9:])   # → 24 16 [256, 258, 260, 265, 259, 261, 263]\nassert lzw_decode(c) == s\n~~~\n\n## 4. 실제 포맷과 비교\n- DEFLATE(RFC 1951): LZ77(창 32KiB, 일치 길이 3~258) + 허프만. gzip·zlib·zip·PNG.\n- bzip2: 블록 BWT → MTF → RLE → 허프만. xz(LZMA2): 큰 창 + 범위 부호, 높은 압축률·느림.\n- zstd(RFC 8878): LZ77 + Huff0 + FSE, 넓은 수준 범위, 사전 학습. brotli(RFC 7932): LZ77 + 문맥 모델링 + 내장 정적 사전. LZ4: 엔트로피 단계 없음.\n\n| 압축기(lzbench, Silesia) | 압축률 | 압축 MB/s | 복원 MB/s |\n|---|---|---|---|\n| zstd 1.5.7 -1 | 2.896 | 510 | 1550 |\n| brotli 1.1.0 -1 | 2.883 | 290 | 425 |\n| zlib 1.3.1 -1 | 2.743 | 105 | 390 |\n| lz4 1.10.0 | 2.101 | 675 | 3850 |\n- 수치는 zstd 공식 README 표(Core i7-9700K 4.9GHz)를 옮긴 것이다. 하드웨어·수준·데이터에 따라 크게 달라지므로 자기 데이터로 다시 잰다. 아래 예처럼 반복이 많은 JSON 로그는 비율이 훨씬 높고, 작은 메시지는 사전이 있어야 줄어든다.\n\n~~~python\nimport bz2, json, lzma, random, zlib\nrandom.seed(7)\nrows = [json.dumps({\"ts\": 1700000000 + i, \"level\": random.choice([\"INFO\", \"WARN\", \"ERROR\"]),\n                    \"pod\": f\"api-{random.randrange(8)}\", \"msg\": \"request handled\",\n                    \"ms\": random.randrange(1, 500)}) for i in range(2000)]\ndata = \"\\n\".join(rows).encode()\nfor name, f in [(\"zlib-6\", lambda b: zlib.compress(b, 6)), (\"bz2-9\", bz2.compress), (\"xz\", lzma.compress)]:\n    print(name, round(len(data) / len(f(data)), 1))\n# → zlib-6 12.8 / bz2-9 21.4 / xz 18.1 (예: 이 환경의 라이브러리 버전 기준)\nzd = \"\\n\".join(rows[:300]).encode()               # 같은 종류 샘플로 만든 사전\nmsg = rows[1500].encode()\nco = zlib.compressobj(9, zdict=zd); withd = co.compress(msg) + co.flush()\ndo = zlib.decompressobj(zdict=zd); assert do.decompress(withd) == msg\nprint(len(msg), len(zlib.compress(msg, 9)), len(withd))   # → 89 81 23\n~~~\n\n## 5. 손실 압축 개요\n- JPEG: 크로마 서브샘플링 → 8×8 DCT(에너지를 저주파로) → 양자화(유일한 손실 단계) → 지그재그·RLE·허프만. 음성은 MDCT·심리음향, 영상은 움직임 보상. 목표는 율-왜곡 최적화.\n\n## 6. 실무 연결·최신 동향\n- 쓰임: HTTP Content-Encoding(gzip·br·zstd), Kafka compression.type(gzip·snappy·lz4·zstd), OCI 이미지 레이어(gzip·zstd), 리눅스 zram·btrfs(lz4·zstd).\n- 선택: 복원 지연 → LZ4·zstd 저수준, 저장 비용 → zstd 고수준·xz, 웹 정적 자산 → brotli·zstd.\n- 파이썬 3.14는 PEP 784로 compression.zstd를 추가했다(compression.gzip·bz2·lzma·zlib는 기존 모듈 재노출, 기존 모듈 폐기 계획 없음).\n- 보안: 비밀과 공격자 입력이 같은 압축 문맥에 있으면 길이 부채널(CRIME·BREACH). 압축 폭탄은 해제 크기 상한으로 막는다.\n\n> 기술사 포인트: \"모델링 + 부호화\" 2단 구조로 설명하고, 엔트로피 하한 → 허프만 H+1 한계 → 산술·ANS로 개선 → LZ로 반복 제거 → DEFLATE·zstd 조합 순으로 쌓으면 논리가 선다. 비교표에는 반드시 측정 조건(데이터·수준·CPU)을 적는다.",
 "sum": "무손실 압축은 엔트로피 H가 하한이며 모든 입력을 줄이는 압축기는 비둘기집 원리로 불가능합니다. 허프만은 정수 비트 때문에 H+1 미만에 머물고 산술 부호·ANS는 H에 근접하며, LZ77·LZW가 반복을 제거한 뒤 엔트로피 부호를 붙인 조합(DEFLATE·zstd·brotli)이 실무 표준입니다. 선택은 압축률·속도·복원 지연·사전 필요성을 데이터로 측정해 결정합니다.",
 "essay": {
  "q": "데이터 압축에 대하여 가. 정보 엔트로피와 무손실 압축의 한계 나. 허프만 부호·산술 부호·ANS의 원리와 비교 다. LZ77 기반 DEFLATE와 zstd·LZ4·brotli의 구조 및 활용 분야를 설명하시오.",
  "intro": "압축은 저장·전송 비용과 지연을 줄이는 기반 기술이며, 확률 모델링과 엔트로피 부호화의 결합으로 이해해야 한다.",
  "body": [
   "엔트로피 H=-∑p log₂ p, 원천 부호화 정리, 크래프트 부등식, 비둘기집 원리에 따른 압축 불가능 입력",
   "허프만(정수 비트, H+1 미만) → 산술 부호(구간 분할, H 근접) → ANS(상태 정수, zstd FSE) 비교표",
   "LZ77(거리·길이)·LZ78·LZW, DEFLATE=LZ77+허프만, bzip2=BWT+MTF, xz=LZ+범위 부호",
   "zstd·brotli·LZ4 비교(측정 조건 명시), 사전 압축, HTTP·Kafka·컨테이너 이미지 적용, CRIME·BREACH"
  ],
  "concl": "압축기 선택은 압축률 하나가 아니라 복원 속도·CPU 비용·데이터 크기·보안 문맥을 함께 보고 실제 데이터로 측정해 결정해야 한다.",
  "kw": [
   "엔트로피",
   "비둘기집",
   "허프만",
   "산술 부호",
   "ANS",
   "LZ77",
   "DEFLATE",
   "zstd",
   "사전 압축"
  ]
 },
 "rel": [
  "dt-greedy-apps",
  "ap-string-index",
  "fd-streaming"
 ]
}
);
