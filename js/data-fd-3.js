/* 알고리즘 코넬 노트 데이터 (fd3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fd-hybrid-sort",
 "s": "fd",
 "area": "정렬",
 "title": "실무 정렬: Timsort·Introsort·pdqsort",
 "kw": [
  "Timsort",
  "minrun",
  "갤로핑",
  "Powersort",
  "Introsort",
  "pdqsort",
  "Dual-Pivot Quicksort",
  "안정 정렬"
 ],
 "cues": [
  [
   "실무 정렬이 순수 퀵·합병 정렬이 아니라 하이브리드인 이유는?",
   "① 실제 데이터는 부분 정렬·중복 키가 많아 이를 이용하면 O(n)에 가깝게 끝낼 수 있음 ② 작은 구간은 상수항·분기 예측·캐시가 지배하므로 삽입 정렬이 빠름 ③ 퀵 정렬의 O(n²) 최악을 힙 정렬 전환으로 막아 O(n log n)을 보장해야 함."
  ],
  [
   "Timsort의 핵심 구성 요소 4가지는?",
   "① 자연 런 탐지(비감소 런 또는 엄격 감소 런을 뒤집음) ② minrun(32~64)까지 짧은 런을 이진 삽입 정렬로 연장 ③ 런 스택 병합 정책(원래 A>B+C, B>C 불변식, CPython 3.11부터 Powersort 정책) ④ 갤로핑 모드(한쪽이 연속 7번 이기면 지수 탐색으로 덩어리 이동). 최선 O(n), 최악 O(n log n), 보조 공간 최대 n/2."
  ],
  [
   "CPython 3.11에서 list.sort의 무엇이 바뀌었나?",
   "병합 순서 정책이 Munro·Wild의 Powersort로 바뀜(bpo-34561). 인접 런 경계마다 이상적 이진 병합 트리에서의 깊이(파워)를 계산해, 스택에 있는 더 큰 파워의 런부터 병합한다. 런 탐지·갤로핑은 그대로이고 병합 순서만 거의 최적(런 길이 엔트로피 경계)으로 바뀌었다."
  ],
  [
   "Introsort는 어떻게 최악 O(n log n)을 보장하나?",
   "퀵 정렬 재귀 깊이가 약 2⌊log₂ n⌋를 넘으면 그 구간을 힙 정렬로 바꾼다. 깊이 한도 안에서는 평균적으로 빠른 퀵 정렬, 한도 초과 구간만 O(m log m) 힙 정렬이므로 전체 O(n log n). 작은 구간(libstdc++는 16 이하)은 삽입 정렬로 마무리."
  ],
  [
   "pdqsort가 introsort보다 나은 점은?",
   "① 분할이 크게 불균형하면 원소를 섞어 패턴을 깨고, 반복되면 힙 정렬로 전환 ② 분할 중 교환이 없으면 부분 삽입 정렬로 정렬·역순 입력을 O(n)에 처리 ③ 피벗과 같은 키를 한 번에 모아 서로 다른 값이 k개면 O(nk)(k가 크면 O(n log n)) ④ 블록 분할로 분기 예측 실패를 줄임. Go 1.19 sort, Rust sort_unstable(1.81 이전)이 채택."
  ],
  [
   "Java는 왜 원시형과 객체 배열에 다른 정렬을 쓰나?",
   "원시형(int[] 등)은 같은 값을 구별할 수 없어 안정성이 의미 없고 비교가 싸므로 Dual-Pivot Quicksort(Yaroslavskiy·Bentley·Bloch)를 쓴다. 객체 배열은 명세상 안정 정렬이어야 하고 compareTo 호출이 비싸므로 비교 횟수가 적고 런에 적응하는 TimSort를 쓴다."
  ]
 ],
 "notes": "## 1. 개념: 왜 하이브리드인가\n- 비교 정렬 하한 Ω(n log n)은 '최악·무작위' 기준일 뿐이다. 실제 데이터는 ① 로그·시계열처럼 이미 부분 정렬 ② 중복 키 다수 ③ 작은 구간에서는 상수항·분기 예측·캐시가 지배한다.\n- 그래서 실무 정렬 = 큰 틀(합병 또는 퀵) + 작은 구간 삽입 정렬 + 최악 방어(힙 정렬 전환) + 입력 패턴 감지.\n\n| 언어·라이브러리 | 안정 정렬 | 불안정 정렬 |\n|---|---|---|\n| Python list.sort | Timsort(3.11부터 Powersort 병합 정책) | 없음 |\n| Java Arrays.sort | 객체: TimSort | 원시형: Dual-Pivot Quicksort |\n| C++ | std::stable_sort(합병 계열) | std::sort: introsort(libstdc++) |\n| Rust slice | sort: driftsort(1.81~) | sort_unstable: pdqsort → ipnsort(1.81~) |\n| Go sort | sort.Stable(제자리 합병) | sort.Sort: pdqsort(1.19~) |\n| NumPy | kind='stable': 자료형별 timsort 또는 기수 정렬 | 기본 'quicksort' = introsort |\n\n## 2. Timsort (Tim Peters, 2002)\n- ① 런 탐지: 비감소 런, 또는 '엄격' 감소 런을 뒤집는다(같은 값이 뒤집히면 안정성이 깨지므로 엄격).\n- ② minrun: n의 상위 6비트(+나머지 비트가 있으면 1)로 32~64를 고른다. n/minrun이 2의 거듭제곱에 가깝거나 약간 작아져 마지막 병합들이 균형을 이룬다. 짧은 런은 이진 삽입 정렬로 minrun까지 늘린다.\n- ③ 병합 정책: 원래 스택 위 세 런 A·B·C에 A > B+C, B > C 불변식을 유지했다. 2015년 KeY 형식 검증으로 이 불변식이 스택 깊은 곳에서 깨지는 버그가 밝혀져 Python·Java가 수정했다.\n- ④ 갤로핑: 한쪽 런이 연속 MIN_GALLOP(초기 7)번 이기면 1, 3, 7, 15…로 지수 탐색 후 이진 탐색해 덩어리째 옮긴다. 무작위 데이터에서는 손해이므로 임계값을 적응적으로 조정한다.\n- 복잡도: 최선 O(n)(정렬된 입력 n-1 비교), 최악 O(n log n), 보조 공간 최대 n/2. 런 길이 엔트로피 H에 대해 O(n + nH)로 런에 적응한다.\n\n~~~python\ndef minrun(n):                        # CPython listsort 방식\n    r = 0\n    while n >= 64:\n        r |= n & 1; n >>= 1\n    return n + r\n\ndef natural_runs(a):\n    runs, i, n = [], 0, len(a)\n    while i < n:\n        j = i + 1\n        if j < n and a[j] < a[i]:     # 엄격 감소 런 → 뒤집기\n            while j < n and a[j] < a[j-1]: j += 1\n            a[i:j] = a[i:j][::-1]\n        else:\n            while j < n and a[j] >= a[j-1]: j += 1\n        runs.append(j - i); i = j\n    return runs\n\nfor n in (63, 65, 1000, 2**20):\n    print(n, minrun(n), -(-n // minrun(n)))   # n, minrun, 런 개수\n# → 63 63 1 / 65 33 2 / 1000 63 16 / 1048576 32 32768\ndata = [1, 2, 5, 9, 8, 7, 3, 4, 4, 6, 0]\nprint(natural_runs(data), data)   # → [4, 3, 3, 1] [1, 2, 5, 9, 3, 7, 8, 4, 4, 6, 0]\nrecs = [('b', 2), ('a', 1), ('b', 1), ('a', 2)]\nprint(sorted(recs, key=lambda r: r[0]))   # → [('a', 1), ('a', 2), ('b', 2), ('b', 1)] 안정\n~~~\n\n## 3. Powersort 병합 정책 (CPython 3.11~)\n- Munro·Wild(2018)의 방법. 3.11.0a1 변경 기록: \"List sorting now uses the merge-ordering strategy from Munro and Wild's powersort()\".\n- 인접한 두 런의 중점을 [0,1]로 정규화했을 때, 그 사이에 처음 들어오는 이분 분수 J/2ᴸ의 L이 경계의 '파워'(이상적 이진 병합 트리에서의 깊이)다.\n- 새 런이 오면 스택 top과의 파워를 계산하고, 그보다 큰 파워를 가진 런들을 먼저 병합한 뒤 push. 스택의 파워는 엄격 감소, 깊이 ≤ log₂ n + 1.\n- 효과: 병합 비용이 엔트로피 하한에 거의 최적. 변경 기록은 \"대부분은 체감 차이가 없고, 기존 정책이 특히 나쁘던 경우 크게 개선\"이라고 적고 있다.\n\n## 4. Introsort와 pdqsort\n- Introsort(Musser, 1997): 퀵 정렬 깊이가 2⌊log₂ n⌋를 넘으면 그 구간을 힙 정렬로 전환, 16개 이하 구간은 삽입 정렬. C++11부터 std::sort는 O(n log n) 비교가 요구되어 순수 퀵 정렬로는 안 된다.\n- pdqsort(Orson Peters): introsort에 ① 불균형 분할 시 원소 섞기 ② 교환 없는 분할 후 부분 삽입 정렬(정렬·역순 O(n)) ③ 같은 키 묶음 분할(서로 다른 값 k개 → O(nk), 논문 정리 1) ④ 분기 없는 블록 분할을 더했다. Go 1.19 sort가 이것으로 재작성됐다.\n- Rust: sort_unstable은 pdqsort 포트였고 1.81(2024.9)에서 ipnsort, 안정 sort는 driftsort로 교체. 비교가 전순서를 지키지 않으면 panic할 수 있다(1.81 호환성 노트).\n\n~~~python\nimport random\ncmp = 0\ndef lt(x, y):\n    global cmp; cmp += 1\n    return x < y\n\ndef insertion(a, lo, hi):\n    for i in range(lo + 1, hi):\n        v, j = a[i], i - 1\n        while j >= lo and lt(v, a[j]):\n            a[j + 1] = a[j]; j -= 1\n        a[j + 1] = v\n\ndef heapsort(a, lo, hi):\n    n = hi - lo\n    def sift(i, size):\n        while 2 * i + 1 < size:\n            c = 2 * i + 1\n            if c + 1 < size and lt(a[lo + c], a[lo + c + 1]): c += 1\n            if not lt(a[lo + i], a[lo + c]): break\n            a[lo + i], a[lo + c] = a[lo + c], a[lo + i]; i = c\n    for i in range(n // 2 - 1, -1, -1): sift(i, n)\n    for end in range(n - 1, 0, -1):\n        a[lo], a[lo + end] = a[lo + end], a[lo]; sift(0, end)\n\ndef partition(a, lo, hi):             # Lomuto, 피벗 = 첫 원소(일부러 취약하게)\n    p, i = a[lo], lo\n    for j in range(lo + 1, hi):\n        if lt(a[j], p):\n            i += 1; a[i], a[j] = a[j], a[i]\n    a[lo], a[i] = a[i], a[lo]\n    return i\n\ndef introsort(a, limit_on=True):\n    global cmp; cmp = 0; fb = 0\n    stack = [(0, len(a), 2 * (len(a).bit_length() - 1))]\n    while stack:\n        lo, hi, depth = stack.pop()\n        if hi - lo <= 16: insertion(a, lo, hi); continue\n        if limit_on and depth == 0: heapsort(a, lo, hi); fb += 1; continue\n        m = partition(a, lo, hi)\n        stack += [(lo, m, depth - 1), (m + 1, hi, depth - 1)]\n    return cmp, fb\n\nn = 2000\nfor name, src in (('정렬됨', list(range(n))), ('무작위', random.Random(1).sample(range(n), n))):\n    for on in (False, True):\n        a = src[:]; c, fb = introsort(a, on)\n        assert a == sorted(src)\n        print(name, '깊이제한' if on else '순수퀵', c, fb)\n# → 정렬됨 순수퀵 1998895 0 / 정렬됨 깊이제한 78644 1\n# → 무작위 순수퀵 27760 0 / 무작위 깊이제한 27791 1\n~~~\n\n## 5. Java Dual-Pivot Quicksort와 선택 기준\n- JDK 7부터 원시형 배열: 피벗 P1 ≤ P2로 세 구간(<P1, 사이, >P2). 비교 수는 약 1.9n ln n으로 고전 퀵(2n ln n)보다 약간 적고, 메모리 스캔량이 적은 것이 실측 우위의 주 원인으로 분석된다(Wild·Nebel 등). JDK 14(JDK-8226297)에서 혼합 삽입 정렬, 이차 시간 방지용 힙 정렬, 런 병합을 넣어 대폭 개편.\n- 객체 배열은 명세상 안정이어야 해서 TimSort(Javadoc: \"adapted from Tim Peters's list sort for Python\"). parallelSort는 ForkJoin 공용 풀에서 병렬 sort-merge.\n\n| 요구 | 고를 것 | 이유 |\n|---|---|---|\n| 안정성(다중 키 정렬) | Timsort·driftsort·합병 | 같은 키 순서 유지 |\n| 메모리 O(log n), 최악 보장 | introsort·pdqsort | 제자리, 힙 정렬 백업 |\n| 거의 정렬된 데이터 | Timsort·pdqsort | 런·패턴 감지로 O(n) 근접 |\n| 정수·고정 길이 키 대량 | 기수 정렬 | 비교 하한 회피 |\n\n~~~python\nimport random, math\nclass K:                              # 비교 횟수를 세는 키\n    n = 0\n    __slots__ = ('v',)\n    def __init__(self, v): self.v = v\n    def __lt__(self, o):\n        K.n += 1; return self.v < o.v\n\ndef count(seq):\n    a = [K(v) for v in seq]; K.n = 0\n    a.sort(); return K.n\n\nn = 10000\nrnd = random.Random(7).sample(range(n), n)\nruns4 = sum((sorted(rnd[i:i + 2500]) for i in range(0, n, 2500)), [])\nprint('log2(n!) 하한 ≈', round(math.lgamma(n + 1) / math.log(2)))   # → 118458\nfor name, s in [('정렬됨', range(n)), ('역순', range(n, 0, -1)), ('무작위', rnd),\n                ('정렬된 런 4개', runs4), ('끝에 10개 추가', list(range(n - 10)) + rnd[:10])]:\n    print(name, count(s))\n# Python 3.13 실행 기준(버전에 따라 수십 회 차이):\n# → 정렬됨 9999 / 역순 9999 / 무작위 120171 / 정렬된 런 4개 29995 / 끝에 10개 추가 10230\n~~~\n\n## 6. 실무 연결·최신 동향\n- 비교 함수가 전순서를 어기면(예: NaN, 비일관 비교자) Java TimSort는 \"Comparison method violates its general contract!\" 예외, Rust 1.81+는 panic 가능. 비교자는 반사·추이·일관성을 지켜야 한다.\n- DB: PostgreSQL EXPLAIN의 Sort Method에 quicksort(메모리 내)·top-N heapsort(LIMIT)·external merge(work_mem 초과)가 나타난다. 같은 원리의 선택이다.\n\n> 기술사 포인트: '정렬 알고리즘 비교'는 이론표(최선·평균·최악·공간·안정성)에 더해 \"언어 표준 라이브러리는 왜 하이브리드인가\"를 Timsort·introsort·pdqsort와 런타임 버전(파이썬 3.11 Powersort, Go 1.19, Rust 1.81)으로 답하면 차별화된다.",
 "sum": "실무 정렬은 합병·퀵 정렬 뼈대에 삽입 정렬·힙 정렬 백업·패턴 감지를 결합한 하이브리드다. 안정성이 필요하면 Timsort(파이썬 3.11부터 Powersort 병합 정책)·driftsort, 제자리·최악 보장이 필요하면 introsort·pdqsort(Go 1.19, Rust ipnsort)를 쓰고, Java는 원시형에 Dual-Pivot Quicksort, 객체에 TimSort를 쓴다.",
 "essay": {
  "q": "실무 정렬 알고리즘에 대하여 가. Timsort의 동작 원리(런·minrun·병합 정책·갤로핑)와 복잡도 나. Introsort와 pdqsort가 퀵 정렬의 최악을 방어하는 방법 다. 언어별 표준 정렬 선택(안정성·원시형/객체)과 선택 기준을 설명하시오.",
  "intro": "비교 정렬 하한 Ω(n log n)은 고정이지만, 실제 데이터의 부분 정렬·중복·작은 구간 특성을 이용하는 하이브리드 정렬이 실무 표준이다.",
  "body": [
   "Timsort: 자연 런 탐지, minrun 32~64와 이진 삽입 정렬, 런 스택 병합 불변식(2015년 형식 검증 버그)과 CPython 3.11 Powersort, 갤로핑 MIN_GALLOP=7, 최선 O(n)·최악 O(n log n)·보조 n/2",
   "Introsort: 깊이 2⌊log₂ n⌋ 초과 시 힙 정렬 전환, 작은 구간 삽입 정렬, C++11 O(n log n) 요구",
   "pdqsort: 불균형 분할 시 섞기, 부분 삽입 정렬, 같은 키 분할 O(nk), 블록 분할; Go 1.19, Rust sort_unstable(1.81 ipnsort)",
   "Java: 원시형 Dual-Pivot Quicksort(JDK 14 개편), 객체 TimSort(안정성 명세), parallelSort; 선택 기준표(안정성·메모리·최악·키 형태)"
  ],
  "concl": "정렬 선택은 이론 복잡도보다 안정성 요구·메모리·데이터 패턴·비교 비용으로 결정하며, 비교자의 전순서 보장이 정확성의 전제다.",
  "kw": [
   "Timsort",
   "minrun",
   "갤로핑",
   "Powersort",
   "Introsort",
   "힙 정렬 전환",
   "pdqsort",
   "Dual-Pivot",
   "안정성"
  ]
 },
 "rel": [
  "fd-quick-sort",
  "fd-merge-sort",
  "fd-heap-sort"
 ]
},
{
 "id": "fd-search",
 "s": "fd",
 "area": "탐색·해싱",
 "title": "순차·이진 탐색과 변형",
 "kw": [
  "보초",
  "이진 탐색",
  "lower bound",
  "루프 불변식",
  "매개변수 탐색",
  "삼분 탐색",
  "보간 탐색",
  "지수 탐색"
 ],
 "cues": [
  [
   "보초(sentinel) 순차 탐색은 무엇을 줄이나?",
   "배열 끝 a[n]에 찾는 값 x를 넣어 두면 루프마다 하던 \"인덱스 < n\" 경계 검사가 필요 없어져 반복당 비교가 2회에서 1회로 준다. 점근 복잡도는 O(n) 그대로이고 상수항만 줄인다. 찾은 위치가 n이면 실패."
  ],
  [
   "lower_bound의 루프 불변식과 종료 시 의미는?",
   "반열린 구간 [lo, hi)에서 불변식 \"a[:lo]의 원소는 모두 x 미만, a[hi:]는 모두 x 이상\"을 유지한다. hi-lo가 매번 줄어 종료하고, lo = hi일 때 lo가 x 이상인 첫 위치(삽입 위치)다. upper_bound는 미만을 이하로 바꾼 것이며 x의 개수 = upper - lower."
  ],
  [
   "이진 탐색의 정수 오버플로 버그란?",
   "mid = (lo + hi) / 2에서 lo + hi가 정수 최댓값을 넘으면 음수가 되는 버그. 2006년 Joshua Bloch가 JDK Arrays.binarySearch에서 보고했다(배열 크기 2³⁰ 이상). 대책은 lo + (hi - lo) / 2 또는 (lo + hi) >>> 1. 파이썬 int는 임의 정밀도라 해당 없다."
  ],
  [
   "매개변수 탐색(답에 대한 이진 탐색)의 적용 조건과 복잡도는?",
   "최적화 문제를 \"답이 x일 때 가능한가?\"라는 결정 문제로 바꿨을 때 판정 결과가 x에 대해 단조(F…F T…T)여야 한다. 복잡도는 O(판정 비용 × log(답의 범위)). 예: D일 안에 배송 가능한 최소 용량, 최소 최대 거리."
  ],
  [
   "보간 탐색이 O(log log n)이 되는 조건과 최악은?",
   "키가 균등 분포일 때 pos = lo + (x - a[lo])(hi - lo)/(a[hi] - a[lo])로 위치를 추정하면 평균 O(log log n). 분포가 치우치거나 중복이 많으면 추정이 계속 빗나가 최악 O(n)이 된다."
  ],
  [
   "정렬 후 이진 탐색이 순차 탐색보다 이득인 손익분기는?",
   "k번 질의 시 순차 탐색은 O(kn), 정렬 후 이진 탐색은 O(n log n + k log n). 대략 k가 log n보다 커지면 정렬이 이득이다. 삽입·삭제가 섞이면 균형 트리, 순서·범위 질의가 필요 없으면 해시(평균 O(1))가 낫다."
  ]
 ],
 "notes": "## 1. 개념\n- 순차 탐색: 정렬이 필요 없고 O(n). 보초(sentinel) a[n] = x를 두면 경계 검사가 사라져 반복당 비교가 1회로 준다. 연결 리스트, 소량, 1회성 질의에 적합.\n- 이진 탐색: 정렬된 배열에서 매번 절반을 버려 최대 ⌊log₂ n⌋ + 1회 비교. 비교 기반 탐색의 하한 Ω(log n)과 일치하므로 최적이다.\n\n| 기법 | 전제 | 평균 | 최악 | 비고 |\n|---|---|---|---|---|\n| 순차(보초) | 없음 | O(n) | O(n) | 상수항 최소 |\n| 이진 | 정렬·임의 접근 | O(log n) | O(log n) | 경계 실수 주의 |\n| 보간 | 정렬·균등 분포 | O(log log n) | O(n) | 분포 민감 |\n| 지수 | 정렬, 크기 미상 | O(log i) | O(log i) | i = 목표 위치 |\n| 삼분 | 단봉 함수 | O(log n) | O(log n) | 극값 탐색 |\n| 해시 | 해시 함수 | O(1) | O(n) | 순서·범위 불가 |\n\n## 2. 불변식과 경계: lower/upper bound\n- 반열린 구간 [lo, hi)와 불변식 \"a[:lo] < x ≤ a[hi:]\"로 쓰면 off-by-one이 사라진다. 종료성은 변량 hi - lo의 엄격 감소로 보인다.\n- 등가 범위 [lower, upper)의 길이 = x의 개수. Java Arrays.binarySearch는 못 찾으면 -(삽입 위치) - 1을 돌려준다.\n- 오버플로: (lo + hi) / 2는 고정폭 정수에서 넘칠 수 있다(2006년 JDK 버그). lo + (hi - lo) / 2를 쓴다.\n\n~~~python\nimport bisect, random\n\ndef lower_bound(a, x, trace=False):\n    lo, hi = 0, len(a)            # 불변식: a[:lo] < x <= a[hi:]\n    while lo < hi:\n        mid = lo + (hi - lo) // 2\n        if trace: print(f'  lo={lo} hi={hi} mid={mid} a[mid]={a[mid]}')\n        if a[mid] < x: lo = mid + 1\n        else: hi = mid\n    return lo\n\ndef upper_bound(a, x):\n    lo, hi = 0, len(a)            # 불변식: a[:lo] <= x < a[hi:]\n    while lo < hi:\n        mid = lo + (hi - lo) // 2\n        if a[mid] <= x: lo = mid + 1\n        else: hi = mid\n    return lo\n\na = [3, 8, 8, 8, 15, 21, 30]\nprint(lower_bound(a, 8, trace=True), upper_bound(a, 8))\n# →   lo=0 hi=7 mid=3 a[mid]=8\n# →   lo=0 hi=3 mid=1 a[mid]=8\n# →   lo=0 hi=1 mid=0 a[mid]=3\n# → 1 4        (8의 개수 = 4 - 1 = 3)\nrng = random.Random(0)\nfor _ in range(2000):             # bisect 오라클과 무작위 비교\n    b = sorted(rng.choices(range(20), k=rng.randrange(0, 15)))\n    x = rng.randrange(-1, 21)\n    assert lower_bound(b, x) == bisect.bisect_left(b, x)\n    assert upper_bound(b, x) == bisect.bisect_right(b, x)\nprint('bisect 일치 OK')           # → bisect 일치 OK\n~~~\n\n## 3. 매개변수 탐색과 삼분 탐색\n- 최적화 → 결정 문제: \"용량 c면 D일 안에 가능한가?\"가 c에 대해 단조이면 처음 True가 되는 c를 이진 탐색한다. O(판정 × log 범위). 실수 범위면 반복 횟수를 고정(예: 100회)하거나 오차 ε까지.\n- 삼분 탐색: 단봉 함수에서 매 반복 1/3을 버려 log₃⸝₂ n회 반복, 반복당 평가 2회. 황금분할 탐색은 평가 하나를 재사용해 반복당 1회. 정수 단봉 함수는 f(m) < f(m+1)을 술어로 한 이진 탐색이 더 효율적이다.\n\n~~~python\ndef first_true(lo, hi, pred):     # pred 가 F..F T..T 로 단조일 때 처음 True 인 값\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if pred(mid): hi = mid\n        else: lo = mid + 1\n    return lo\n\ndef can_ship(w, days, cap):       # 용량 cap 으로 days 일 안에 순서대로 실을 수 있나\n    need, cur = 1, 0\n    for x in w:\n        if cur + x > cap: need, cur = need + 1, 0\n        cur += x\n    return need <= days\n\nw = list(range(1, 11))\nans = first_true(max(w), sum(w), lambda c: can_ship(w, 5, c))\nbrute = next(c for c in range(max(w), sum(w) + 1) if can_ship(w, 5, c))\nprint(ans, brute)                 # → 15 15\nr = first_true(0, 10**12 + 1, lambda m: m * m > 10**12) - 1\nprint(r, r == 10**6)              # → 1000000 True  (정수 제곱근)\n\ndef ternary_max(f, lo, hi):\n    calls = 0\n    while hi - lo > 2:\n        m1, m2 = lo + (hi - lo) // 3, hi - (hi - lo) // 3\n        calls += 2\n        if f(m1) < f(m2): lo = m1 + 1\n        else: hi = m2 - 1\n    return max(range(lo, hi + 1), key=f), calls\nprint(ternary_max(lambda x: -(x - 37) ** 2, 0, 10**6))   # → (37, 62)\n~~~\n\n## 4. 보간·지수 탐색과 손익분기\n- 보간: pos = lo + (x - a[lo])(hi - lo)/(a[hi] - a[lo]). 균등 분포에서 평균 O(log log n), 치우친 분포·중복이 많으면 O(n)으로 무너진다(아래 실측).\n- 지수: 1, 2, 4, 8…로 상한을 찾고 그 안에서 이진 탐색, O(log i). 크기를 모르는 스트림이나 앞쪽에 있을 가능성이 큰 키에 좋다.\n- 손익분기: k번 질의면 O(kn) 대 O(n log n + k log n). k ≳ log n이면 정렬 후 이진 탐색이 이득.\n\n~~~python\nimport random\ndef probes(a, x, interp):\n    lo, hi, p = 0, len(a) - 1, 0\n    while lo <= hi and a[lo] <= x <= a[hi]:\n        p += 1\n        if interp and a[hi] != a[lo]:\n            pos = lo + (x - a[lo]) * (hi - lo) // (a[hi] - a[lo])\n        else:\n            pos = (lo + hi) // 2\n        if a[pos] == x: return p\n        if a[pos] < x: lo = pos + 1\n        else: hi = pos - 1\n    return p\n\nrng = random.Random(3)\nn = 1 << 20\nuni = sorted(rng.sample(range(10 * n), n))\nskew = sorted(int(1.0001 ** rng.randrange(200000)) for _ in range(n))   # 지수적으로 치우침\nfor name, a in (('균등', uni), ('치우침', skew)):\n    qs = [rng.choice(a) for _ in range(200)]\n    b = sum(probes(a, q, False) for q in qs) / 200\n    t = sum(probes(a, q, True) for q in qs) / 200\n    print(name, '이진', round(b, 1), '보간', round(t, 1))\n# → 균등 이진 19.0 보간 4.1\n# → 치우침 이진 13.0 보간 76736.0\n~~~\n\n## 5. 실무 연결\n- git bisect: 커밋 n개 중 회귀 도입 지점을 O(log n)번의 빌드·테스트로 찾는 매개변수 탐색. 배포에서도 \"어느 버전부터 지연이 늘었나\"를 같은 방식으로 좁힌다.\n- 저장 엔진: B-트리 노드 안의 키 탐색, LSM 트리 SSTable의 인덱스 블록 탐색이 모두 이진 탐색이다.\n- 라이브러리: Python bisect(3.10부터 key 인자), Go sort.Search·sort.Find(1.19), C++ lower_bound/upper_bound/equal_range.\n\n> 기술사 포인트: 이진 탐색은 코드보다 \"불변식 → 종료성 → 경계(lower/upper) → 오버플로\"의 정확성 논증과, 결정 문제의 단조성으로 최적화를 푸는 매개변수 탐색까지 써야 고득점이다.",
 "sum": "이진 탐색은 정렬 배열에서 불변식 a[:lo] < x ≤ a[hi:]를 유지하며 O(log n)에 lower/upper bound를 구하고, mid 계산의 오버플로에 주의한다. 단조 술어가 있으면 답 자체를 이진 탐색(매개변수 탐색)하고, 분포·크기 조건에 따라 보간(평균 O(log log n), 최악 O(n))·지수·삼분 탐색을 고른다.",
 "essay": {
  "q": "탐색 알고리즘에 대하여 가. 순차 탐색(보초)과 이진 탐색의 원리와 복잡도 나. 이진 탐색의 정확성(루프 불변식, lower/upper bound, 오버플로) 다. 매개변수 탐색·보간 탐색·지수 탐색의 적용 조건과 실무 사례를 설명하시오.",
  "intro": "탐색은 데이터의 정렬 여부·분포·질의 빈도에 따라 순차, 이진, 변형 탐색, 해시 중에서 고르는 문제이며 경계 처리의 정확성이 핵심이다.",
  "body": [
   "순차 탐색 O(n)과 보초로 경계 검사 제거, 이진 탐색 O(log n)과 비교 하한 Ω(log n)",
   "반열린 구간 불변식, lower/upper bound와 등가 범위, 종료성(변량), (lo+hi)/2 오버플로와 2006년 JDK 사례",
   "매개변수 탐색: 단조 결정 문제, O(판정 × log 범위), 배송 용량·정수 제곱근 예; 삼분·황금분할 탐색",
   "보간 탐색 평균 O(log log n)·최악 O(n), 지수 탐색 O(log i), 손익분기 k ≳ log n, git bisect·B-트리·SSTable"
  ],
  "concl": "탐색 기법은 데이터 전제(정렬·분포·크기)와 질의 패턴으로 고르며, 불변식 기반 구현과 오라클 테스트로 경계 오류를 막아야 한다.",
  "kw": [
   "보초",
   "이진 탐색",
   "루프 불변식",
   "lower bound",
   "오버플로",
   "매개변수 탐색",
   "보간 탐색",
   "지수 탐색",
   "git bisect"
  ]
 },
 "rel": [
  "fd-correctness",
  "fd-lowerbound",
  "fd-tree-search"
 ]
},
{
 "id": "fd-hashing",
 "s": "fd",
 "area": "탐색·해싱",
 "title": "해싱과 충돌 해결",
 "kw": [
  "유니버설 해싱",
  "체이닝",
  "개방 주소법",
  "적재율",
  "이중 해싱",
  "로빈후드 해싱",
  "쿠쿠 해싱",
  "SipHash"
 ],
 "cues": [
  [
   "유니버설 해싱의 정의와 보장은?",
   "해시 함수 집합 H에서 함수를 무작위로 고를 때, 서로 다른 두 키의 충돌 확률이 1/m 이하인 집합. 예: h(k) = ((ak + b) mod p) mod m. 공격자가 a, b를 모르면 어떤 입력에도 체이닝 탐색 기대 시간이 O(1 + α)다."
  ],
  [
   "체이닝과 개방 주소법의 기대 탐사 수 공식은?",
   "적재율 α = n/m. 체이닝 실패 탐색 Θ(1 + α). 개방 주소(균등 해싱 가정) 실패 ≤ 1/(1-α), 성공 ≤ (1/α)ln(1/(1-α)). 선형 탐사는 군집 때문에 실패 ≈ ½(1 + 1/(1-α)²)로 α = 0.9에서 약 50회(이중 해싱은 10회)."
  ],
  [
   "1차 군집과 2차 군집의 차이는?",
   "1차 군집: 선형 탐사에서 채워진 연속 블록이 커질수록 블록에 떨어질 확률도 커져 블록이 더 커지는 현상. 2차 군집: 이차 탐사에서 같은 홈 주소를 가진 키들이 같은 탐사열을 따라가는 현상. 이중 해싱은 키마다 간격 h₂(k)가 달라 둘 다 줄인다."
  ],
  [
   "개방 주소법에서 삭제를 그냥 하면 안 되는 이유와 대책은?",
   "빈칸은 탐색 종료 신호라서 중간 원소를 비우면 그 뒤에 있는 키를 못 찾는다. 대책: 톰스톤(DELETED 표시)으로 탐색은 계속하고 삽입은 재사용하되 쌓이면 재구성, 또는 선형 탐사에서 뒤 원소를 당겨오는 backward shift 삭제."
  ],
  [
   "로빈후드 해싱과 쿠쿠 해싱의 핵심 아이디어는?",
   "로빈후드: 삽입 중 자기 홈에서 덜 멀리 온 원소의 자리를 빼앗아 탐사 거리의 분산과 최댓값을 크게 줄인다. 쿠쿠: 키마다 두 후보 자리(h₁, h₂) 중 하나에만 두어 조회 최악 O(1)을 보장하고, 삽입 시 기존 원소를 다른 후보로 밀어내며 사이클이면 재해싱한다."
  ],
  [
   "해시 DoS 공격과 언어 런타임의 대응은?",
   "충돌하는 키를 대량으로 보내 해시 테이블 연산을 O(n)으로, 전체를 O(n²)으로 만드는 공격(2011년 28C3 공개). 대응: 무작위 시드를 쓰는 키 기반 해시 SipHash(Python 3.4 SipHash24 → 3.11 siphash13, Rust SipHash 1-3), Java 8 HashMap은 체인 길이 8 이상(테이블 용량 64 이상일 때)에서 레드블랙 트리로 전환해 최악 O(log n)."
  ]
 ],
 "notes": "## 1. 해시 함수 설계\n- 나눗셈법 h(k) = k mod m: m이 2의 거듭제곱이면 하위 비트만 써서 패턴에 취약 → 2의 거듭제곱에서 먼 소수를 쓴다.\n- 곱셈법 h(k) = ⌊m · frac(kA)⌋, A ≈ (√5 - 1)/2(Knuth). m = 2ᵖ로 두고 곱셈·시프트로 구현 가능.\n- 유니버설 해싱: H = {((ak + b) mod p) mod m}, p는 키 범위보다 큰 소수. 서로 다른 두 키의 충돌 확률 ≤ 1/m. 함수를 실행 시 무작위로 고르므로 '나쁜 입력'이 존재하지 않는다(기대값이 입력이 아니라 무작위 선택에 대한 것).\n\n~~~python\nimport random\nfrom collections import Counter\nrng = random.Random(1)\nm, p = 1024, (1 << 61) - 1            # p: 메르센 소수\nkeys = [i * 1024 for i in range(2000)]   # 공격자가 고른 키: 모두 1024의 배수\nmax_bucket = lambda h: max(Counter(h(k) for k in keys).values())\nprint('k mod 1024    최대 버킷', max_bucket(lambda k: k % m))      # → 2000\na, b = rng.randrange(1, p), rng.randrange(p)\nprint('유니버설 해싱 최대 버킷', max_bucket(lambda k: ((a * k + b) % p) % m))   # → 4\n\nx, y, hit, T = 12345, 67890, 0, 200000   # 고정된 두 키, (a,b) 를 매번 새로 뽑음\nfor _ in range(T):\n    a, b = rng.randrange(1, p), rng.randrange(p)\n    hit += ((a * x + b) % p) % m == ((a * y + b) % p) % m\nse = (1 / m / T) ** 0.5\nprint(f'충돌률 {hit / T:.5f} ≈ 1/m = {1 / m:.5f} (표본오차 ±{se:.5f})')\n# → 충돌률 0.00106 ≈ 1/m = 0.00098 (표본오차 ±0.00007)\n~~~\n\n## 2. 충돌 해결과 적재율 α = n/m\n\n| 구분 | 체이닝 | 선형 탐사 | 이중 해싱 |\n|---|---|---|---|\n| 실패 탐색 기대 | 1 + α | ½(1 + 1/(1-α)²) | ≤ 1/(1-α) |\n| 성공 탐색 기대 | 1 + α/2 | ½(1 + 1/(1-α)) | ≤ (1/α)ln(1/(1-α)) |\n| α 범위 | 1 초과 가능 | 보통 ≤ 0.7 | 보통 ≤ 0.8 |\n| 캐시 지역성 | 낮음(포인터) | 매우 높음 | 낮음 |\n| 삭제 | 쉬움 | 톰스톤·backward shift | 톰스톤 |\n\n- 1차 군집(선형): 연속 블록이 길수록 더 잘 맞아 더 길어진다. 2차 군집(이차 탐사): 같은 홈이면 같은 탐사열. 이중 해싱은 간격 h₂(k)가 m과 서로소여야 모든 칸을 돈다(m 소수, 또는 m = 2ᵖ이고 h₂ 홀수).\n\n~~~python\nimport random\nM = 10007\nrng = random.Random(42)\n\ndef probes_open(keys, step):          # 실패 탐색 평균 탐사 수(빈칸까지)\n    T = [None] * M\n    for k in keys:\n        h, s, i = k % M, step(k), 0\n        while T[(h + i * s) % M] is not None: i += 1\n        T[(h + i * s) % M] = k\n    tot = 0\n    for _ in range(3000):\n        k = rng.randrange(10**12)\n        h, s, i = k % M, step(k), 0\n        while T[(h + i * s) % M] is not None: i += 1\n        tot += i + 1\n    return tot / 3000\n\nfor a in (0.5, 0.75, 0.9):\n    keys = rng.sample(range(10**12), int(a * M))\n    lin = probes_open(keys, lambda k: 1)\n    dbl = probes_open(keys, lambda k: 1 + (k // M) % (M - 1))\n    print(f'α={a}: 선형 {lin:.1f} (공식 {0.5 * (1 + 1 / (1 - a) ** 2):.1f}) | '\n          f'이중 {dbl:.1f} (공식 {1 / (1 - a):.1f}) | 체이닝 비교 {a:.2f}')\n# → α=0.5: 선형 2.5 (공식 2.5) | 이중 2.0 (공식 2.0) | 체이닝 비교 0.50\n# → α=0.75: 선형 7.7 (공식 8.5) | 이중 3.9 (공식 4.0) | 체이닝 비교 0.75\n# → α=0.9: 선형 44.6 (공식 50.5) | 이중 9.9 (공식 10.0) | 체이닝 비교 0.90\n~~~\n\n## 3. 삭제·재해싱·고급 기법\n- 삭제: 개방 주소에서 칸을 비우면 탐사열이 끊긴다 → 톰스톤. 톰스톤이 쌓이면 실효 α가 올라가므로 주기적 재구성.\n- 재해싱: α가 임계(Java HashMap 0.75, CPython dict 2/3)를 넘으면 2배 확장 → 분할상환 O(1).\n- 로빈후드: 탐사 거리(DIB)가 작은 '부자' 원소를 밀어내 거리 분산을 줄인다. 실패 탐색은 현재 거리 > 칸 원소의 거리면 즉시 종료.\n- 쿠쿠: 후보 두 자리만 확인하므로 조회 최악 O(1). 2-테이블은 α < 0.5에서 삽입 기대 O(1).\n- 스위스 테이블(Abseil): 16칸 그룹의 제어 바이트(해시 7비트)를 SIMD로 한 번에 비교. Go 1.24 내장 map, Rust HashMap(hashbrown, 문서상 \"quadratic probing and SIMD lookup\").\n- 완전 해싱(FKS): 정적 키 집합에서 2단계(버킷 크기 nⱼ에 nⱼ² 칸) → 기대 공간 O(n), 조회 최악 O(1).\n\n~~~python\nimport random, statistics\nM = 4096\nrng = random.Random(5)\n\ndef build(keys, robin):               # 각 칸의 탐사 거리(홈에서 떨어진 칸 수)\n    T = [None] * M\n    for k in keys:\n        cur, d, i = k, 0, hash(k) % M\n        while True:\n            j = (i + d) % M\n            if T[j] is None:\n                T[j] = (cur, d); break\n            if robin and T[j][1] < d:         # 덜 멀리 온 원소를 밀어냄\n                (cur, d), T[j] = T[j], (cur, d)\n                i = (j - d) % M\n            d += 1\n    return [e[1] for e in T if e is not None]\n\nkeys = rng.sample(range(10**9), int(0.9 * M))\nfor robin in (False, True):\n    ds = build(keys, robin)\n    print('로빈후드' if robin else '선형탐사', '평균', round(statistics.mean(ds), 2),\n          '최대', max(ds), '분산', round(statistics.pvariance(ds), 1))\n# → 선형탐사 평균 5.34 최대 330 분산 451.9\n# → 로빈후드 평균 5.34 최대 26 분산 35.4\n~~~\n\n## 4. 실무 연결·보안\n- 해시 DoS(2011년 28C3): 충돌 키를 대량 POST해 서버 CPU를 고갈. 대응은 무작위 시드 + 키 기반 PRF인 SipHash(Aumasson·Bernstein, 2012). Python은 PEP 456(3.4)에서 SipHash24, 3.11부터 siphash13 기본(PYTHONHASHSEED로 고정 가능). Rust 기본 해셔도 SipHash 1-3. Java 8 HashMap은 한 버킷 체인이 8 이상이고 테이블 용량이 64 이상이면 레드블랙 트리로 바꿔 최악 O(log n).\n- 분산 시스템: 키 → 노드 배치는 일관 해싱·랑데부 해싱, 무결성은 암호 해시(SHA-256)로 목적이 다르다. 테이블용 해시는 속도, 암호 해시는 충돌 저항성이 목표.\n\n> 기술사 포인트: 해싱 답안은 \"해시 함수 → 충돌 해결 비교표 → α별 기대 탐사 공식 → 삭제·재해싱 → 해시 DoS와 SipHash\" 순으로 쓰고, 유니버설 해싱의 1/m 보장이 왜 공격을 무력화하는지(기대값의 대상이 입력이 아니라 무작위 함수 선택)를 설명한다.",
 "sum": "해싱은 키를 O(1) 평균으로 찾기 위해 해시 함수와 충돌 해결을 설계하는 문제로, 체이닝은 1 + α, 개방 주소는 1/(1-α) 수준의 기대 탐사(선형 탐사는 군집으로 더 나쁨)를 가진다. 로빈후드·쿠쿠·스위스 테이블이 실무 성능을, 유니버설 해싱과 SipHash가 해시 DoS 방어를 담당한다.",
 "essay": {
  "q": "해싱에 대하여 가. 해시 함수 설계 방법(나눗셈·곱셈·유니버설 해싱) 나. 충돌 해결 기법(체이닝, 선형·이차·이중 해싱)의 적재율별 성능 비교 다. 해시 DoS 공격과 대응(SipHash, 트리화) 및 최신 해시 테이블 구현 동향을 설명하시오.",
  "intro": "해시 테이블은 평균 O(1) 탐색을 제공하지만, 성능과 안전성은 해시 함수 품질·적재율·충돌 해결 방식에 달려 있다.",
  "body": [
   "해시 함수: 나눗셈(소수 m), 곱셈(Knuth A), 유니버설 해싱 ((ak+b) mod p) mod m과 충돌 확률 ≤ 1/m",
   "충돌 해결: 체이닝 1+α, 선형 탐사 ½(1+1/(1-α)²)와 1차 군집, 이차 탐사 2차 군집, 이중 해싱 1/(1-α); 삭제 톰스톤, 재해싱 분할상환 O(1)",
   "고급 기법: 로빈후드(분산 감소), 쿠쿠(조회 최악 O(1)), 완전 해싱 FKS, 스위스 테이블(Go 1.24, Rust hashbrown)",
   "보안: 해시 DoS(2011), SipHash(Python 3.11 siphash13, Rust SipHash 1-3), Java 8 HashMap 트리화로 최악 O(log n)"
  ],
  "concl": "해시 테이블은 적재율 관리와 무작위화된 해시 함수를 함께 설계해야 평균 성능과 최악 공격 내성을 모두 얻는다.",
  "kw": [
   "유니버설 해싱",
   "적재율",
   "체이닝",
   "선형 탐사",
   "이중 해싱",
   "톰스톤",
   "로빈후드",
   "쿠쿠 해싱",
   "SipHash"
  ]
 },
 "rel": [
  "fd-streaming",
  "dt-randomized",
  "ap-distributed"
 ]
},
{
 "id": "fd-tree-search",
 "s": "fd",
 "area": "탐색·해싱",
 "title": "탐색 트리와 스킵 리스트의 분석",
 "kw": [
  "이진 탐색 트리",
  "기대 높이",
  "AVL",
  "레드블랙 트리",
  "회전",
  "B-트리",
  "스킵 리스트",
  "트립"
 ],
 "cues": [
  [
   "무작위 순서로 n개를 BST에 넣을 때 평균 깊이가 O(log n)인 이유는?",
   "키 i와 j가 비교될(조상 관계가 될) 확률은 i..j 중 둘 중 하나가 먼저 삽입될 확률 2/(|j-i|+1)이다. 이를 모두 더하면 평균 깊이 2(1+1/n)Hₙ - 4 ≈ 2 ln n ≈ 1.39 log₂ n. 퀵 정렬의 기대 비교 횟수와 같은 구조이며, 기대 높이는 점근적으로 약 4.311 ln n이다."
  ],
  [
   "AVL과 레드블랙 트리의 높이 상한과 회전 횟수를 비교하면?",
   "높이: AVL < 1.4405 log₂(n+2), RB ≤ 2 log₂(n+1). 삽입 회전: 둘 다 최대 2회(AVL은 단일 또는 이중 회전 한 번). 삭제 회전: AVL은 최대 O(log n), RB는 최대 3회. 따라서 읽기 위주는 AVL, 쓰기 많은 범용(Linux rbtree, Java TreeMap)은 RB."
  ],
  [
   "B-트리 높이와 디스크 접근 횟수는?",
   "최소 차수 t일 때 높이 h ≤ log_t((n+1)/2)이고 탐색 디스크 접근은 O(h) = O(log_t n). n = 10⁹, t = 500이면 높이 ≤ 3이므로 루트를 메모리에 두면 2~3회 I/O로 끝난다. 노드 하나를 디스크 페이지 크기에 맞춰 팬아웃을 키우는 것이 핵심."
  ],
  [
   "스킵 리스트의 기대 탐색 비용은?",
   "각 노드가 확률 p로 한 레벨씩 올라가면 기대 레벨 수는 log₁⸝ₚ n이고, 탐색 경로를 거꾸로 따라가는 분석으로 기대 비용 ≈ (log₁⸝ₚ n)/p + 1/(1-p). p = 1/2이면 약 2 log₂ n 단계. 기대 포인터 수는 n/(1-p)."
  ],
  [
   "트립(treap)이 입력 순서와 무관하게 O(log n)인 이유는?",
   "키에 대해 BST, 무작위 우선순위에 대해 힙 성질을 동시에 만족하는 트리는 유일하고, 그 형태는 \"우선순위 순서로 키를 삽입한 BST\"와 같다. 우선순위가 무작위이므로 무작위 삽입 BST와 같은 분포가 되어 기대 깊이 O(log n). split/merge로 구간 연산도 O(log n) 기대."
  ],
  [
   "실제 시스템에서 이 구조들이 쓰이는 곳은?",
   "레드블랙 트리: Linux 스케줄러(CFS·EEVDF의 실행 큐), Java TreeMap, C++ std::map 구현들. B+트리: InnoDB·PostgreSQL 인덱스, etcd의 bbolt. 스킵 리스트: Redis Sorted Set, LevelDB·RocksDB memtable, Java ConcurrentSkipListMap."
  ]
 ],
 "notes": "## 1. BST 분석: 왜 평균 O(log n), 최악 O(n)인가\n- 모든 연산은 O(h). 무작위 순서 삽입이면 키 i, j가 조상 관계일 확률이 2/(|j-i|+1) → 평균 깊이 2(1+1/n)Hₙ - 4 ≈ 2 ln n ≈ 1.39 log₂ n(무작위 퀵 정렬 비교 횟수와 같은 계산).\n- 기대 높이는 점근적으로 약 4.311 ln n(Devroye)이지만 낮은 차수 항 때문에 실제 n에서는 더 작다.\n- 정렬된 입력이면 높이 n-1(연결 리스트로 퇴화). 그래서 균형 유지 또는 무작위화가 필요하다.\n\n~~~python\nimport random, math\ndef insert_depths(keys):              # 비재귀 BST 삽입, 각 노드 깊이\n    root, L, R, depth = None, {}, {}, {}\n    for k in keys:\n        if root is None:\n            root = k; depth[k] = 0; continue\n        cur, d = root, 0\n        while True:\n            d += 1\n            side = L if k < cur else R\n            if cur in side: cur = side[cur]\n            else:\n                side[cur] = k; depth[k] = d; break\n    return depth\n\nn = 2**14\nrng = random.Random(0)\navg = [sum(insert_depths(rng.sample(range(n), n)).values()) / n for _ in range(5)]\nH = sum(1 / i for i in range(1, n + 1))\nprint('평균 깊이', round(sum(avg) / 5, 2), '| 이론 2(1+1/n)Hₙ-4 =', round(2 * (1 + 1 / n) * H - 4, 2))\n# → 평균 깊이 16.44 | 이론 2(1+1/n)Hₙ-4 = 16.56\nh = [max(insert_depths(rng.sample(range(n), n)).values()) for _ in range(5)]\nprint('높이', h, '| 4.311·ln n ≈', round(4.311 * math.log(n), 1))\n# → 높이 [33, 31, 30, 29, 32] | 4.311·ln n ≈ 41.8\nprint('정렬 입력 높이', max(insert_depths(range(2000)).values()))   # → 정렬 입력 높이 1999\nn = 10**6\nprint('AVL ≤', round(1.4405 * math.log2(n + 2) - 0.3277, 1), '| RB ≤', round(2 * math.log2(n + 1), 1))\n# → AVL ≤ 28.4 | RB ≤ 39.9\nfor t in (2, 100, 500):               # B-트리 최소 차수 t, n = 10^9\n    print(f't={t}: 높이 ≤ {math.floor(math.log((10**9 + 1) / 2, t))}')\n# → t=2: 높이 ≤ 28 / t=100: 높이 ≤ 4 / t=500: 높이 ≤ 3\n~~~\n\n## 2. 균형 유지 비용 비교 (구조 상세는 자료구조 노트 참고)\n\n| 구조 | 높이(최악) | 삽입 회전 | 삭제 회전 | 보장 종류 | 대표 사용처 |\n|---|---|---|---|---|---|\n| AVL | < 1.44 log₂ n | ≤ 2 | O(log n) | 최악 | 읽기 위주 색인 |\n| 레드블랙 | ≤ 2 log₂(n+1) | ≤ 2 | ≤ 3 | 최악 | Linux rbtree, TreeMap |\n| B/B+트리 | log_t((n+1)/2) | 분할·병합 | 분할·병합 | 최악 | DB 인덱스 |\n| 스킵 리스트 | 기대 O(log n) | 없음 | 없음 | 기대 | Redis ZSET, memtable |\n| 트립 | 기대 O(log n) | 기대 < 2 | 기대 < 2 | 기대 | 구간 연산, 영속 구조 |\n| 스플레이 | O(n) | 접근마다 | 접근마다 | 분할상환 O(log n) | 캐시형 접근 |\n\n- RB는 재색칠이 분할상환 O(1)이고 회전 수가 상수라 쓰기가 많을 때 유리하고, AVL은 더 낮아서 탐색이 약간 빠르다.\n\n## 3. B-트리: 디스크 접근 횟수 분석\n- 최소 차수 t: 노드당 키 t-1 ~ 2t-1개. 탐색 I/O = O(log_t n), 노드 내부 탐색은 CPU O(log t).\n- 4~16KB 페이지에 키 수백 개 → n = 10⁹에서도 높이 3~4. 루트·상위 레벨은 버퍼 풀에 상주해 실제 I/O는 1~2회.\n- B+트리는 데이터를 리프에만 두고 리프를 연결 → 범위 스캔이 순차 I/O.\n\n## 4. 스킵 리스트와 트립\n- 스킵 리스트: 레벨을 확률 p로 올림. 기대 탐색 비용 ≈ (log₁⸝ₚ n)/p + 1/(1-p), p = 1/2이면 약 2 log₂ n. 회전이 없어 락프리 병행 구현이 쉽다.\n- 트립: 키는 BST, 무작위 우선순위는 힙 → 무작위 BST와 같은 분포. split/merge 두 연산으로 삽입·삭제·구간 분리를 구현한다.\n\n~~~python\nimport random, math\nclass SkipList:\n    MAXL = 32\n    def __init__(self, seed):\n        self.rng, self.head, self.level = random.Random(seed), [None] * self.MAXL, 1\n    def search(self, key):            # 노드 = [key, next0, next1, ...]\n        steps, x = 0, None\n        for i in range(self.level - 1, -1, -1):\n            nxt = self.head[i] if x is None else x[i + 1]\n            while nxt is not None and nxt[0] < key:\n                x, steps = nxt, steps + 1\n                nxt = x[i + 1]\n            steps += 1                # 아래 레벨로 내려가는 한 칸\n        nxt = self.head[0] if x is None else x[1]\n        return (nxt is not None and nxt[0] == key), steps\n    def insert(self, key):\n        update, x = [None] * self.MAXL, None\n        for i in range(self.level - 1, -1, -1):\n            nxt = self.head[i] if x is None else x[i + 1]\n            while nxt is not None and nxt[0] < key:\n                x = nxt; nxt = x[i + 1]\n            update[i] = x\n        lv = 1\n        while lv < self.MAXL and self.rng.random() < 0.5: lv += 1\n        self.level = max(self.level, lv)\n        node = [key] + [None] * lv\n        for i in range(lv):\n            prev = update[i]\n            if prev is None: node[i + 1], self.head[i] = self.head[i], node\n            else: node[i + 1], prev[i + 1] = prev[i + 1], node\n\nrng = random.Random(1)\nfor n in (1000, 10000, 100000):\n    s = SkipList(seed=n)\n    keys = rng.sample(range(10 * n), n)\n    for k in keys: s.insert(k)\n    qs = rng.sample(keys, 500)\n    ok = all(s.search(q)[0] for q in qs)\n    avg = sum(s.search(q)[1] for q in qs) / 500\n    print(n, ok, '레벨', s.level, '평균 단계', round(avg, 1), '| 2·log2 n =', round(2 * math.log2(n), 1))\n# → 1000 True 레벨 11 평균 단계 20.1 | 2·log2 n = 19.9\n# → 10000 True 레벨 16 평균 단계 27.7 | 2·log2 n = 26.6\n# → 100000 True 레벨 16 평균 단계 32.0 | 2·log2 n = 33.2\n~~~\n\n~~~python\nimport random, math\nrng = random.Random(9)\nclass Node:\n    __slots__ = ('k', 'pr', 'l', 'r')\n    def __init__(self, k): self.k, self.pr, self.l, self.r = k, rng.random(), None, None\n\ndef split(t, k):                      # (< k, >= k)\n    if t is None: return None, None\n    if t.k < k:\n        a, b = split(t.r, k); t.r = a; return t, b\n    a, b = split(t.l, k); t.l = b; return a, t\n\ndef merge(a, b):                      # a 의 키 < b 의 키, 우선순위 큰 쪽이 루트\n    if a is None or b is None: return a or b\n    if a.pr > b.pr:\n        a.r = merge(a.r, b); return a\n    b.l = merge(a, b.l); return b\n\ndef insert(t, k):\n    a, b = split(t, k); return merge(merge(a, Node(k)), b)\ndef erase(t, k):\n    a, b = split(t, k); _, c = split(b, k + 1); return merge(a, c)\ndef height(t):\n    return 0 if t is None else 1 + max(height(t.l), height(t.r))\ndef inorder(t, out):\n    while t:\n        inorder(t.l, out); out.append(t.k); t = t.r\n    return out\n\nn, t = 20000, None\nfor k in range(n): t = insert(t, k)   # 정렬된 순서로 넣어도 균형\nprint('높이', height(t), '| log2 n =', round(math.log2(n), 1))   # → 높이 31 | log2 n = 14.3\nfor k in range(0, n, 2): t = erase(t, k)\nassert inorder(t, []) == list(range(1, n, 2))\nprint('삭제 후 노드', len(inorder(t, [])), '높이', height(t))    # → 삭제 후 노드 10000 높이 30\n~~~\n\n## 5. 실무 연결\n- Linux: CFS와 6.6의 EEVDF 실행 큐, epoll, 타이머가 rbtree. DB: InnoDB 클러스터 인덱스·PostgreSQL nbtree는 B+트리, 쿠버네티스 etcd의 저장소 bbolt도 B+트리.\n- Redis Sorted Set은 원소가 많으면 스킵 리스트 + 해시(ZRANGE 범위 질의 O(log n + k)). LevelDB·RocksDB memtable도 스킵 리스트.\n\n> 기술사 포인트: \"균형 트리 비교\" 문제는 구조 그림보다 높이 상한(1.44 vs 2 log₂ n), 회전 횟수, 보장의 종류(최악·기대·분할상환), 저장 매체(메모리 vs 디스크)를 축으로 한 비교표와 사용처로 답한다.",
 "sum": "BST는 무작위 삽입 시 평균 깊이 약 1.39 log₂ n이지만 정렬 입력에 O(n)으로 퇴화하므로, 최악 보장(AVL·레드블랙), 디스크 I/O 최소화(B-트리 O(log_t n)), 무작위화(스킵 리스트·트립의 기대 O(log n))로 균형을 유지한다. 선택 기준은 읽기·쓰기 비율, 보장 종류, 저장 매체, 병행성이다.",
 "essay": {
  "q": "탐색 트리에 대하여 가. 이진 탐색 트리의 평균·최악 높이 분석 나. AVL·레드블랙·B-트리의 균형 유지 비용과 높이 상한 비교 다. 스킵 리스트·트립의 확률적 균형과 실무 적용 사례를 설명하시오.",
  "intro": "탐색 트리의 모든 연산 비용은 높이에 비례하므로, 높이를 O(log n)으로 유지하는 방식(결정적 균형, 디스크 팬아웃, 무작위화)이 설계의 핵심이다.",
  "body": [
   "BST: 무작위 삽입 평균 깊이 2(1+1/n)Hₙ-4 ≈ 1.39 log₂ n, 기대 높이 ≈ 4.311 ln n, 정렬 입력 시 O(n) 퇴화",
   "AVL(높이 < 1.44 log₂ n, 삭제 회전 O(log n)) vs 레드블랙(≤ 2 log₂(n+1), 삽입 ≤ 2·삭제 ≤ 3회전, 재색칠 분할상환 O(1))",
   "B/B+트리: 높이 ≤ log_t((n+1)/2), 디스크 I/O O(log_t n), 페이지 크기 팬아웃, 리프 연결 범위 스캔",
   "스킵 리스트 기대 비용 ≈ (log₁⸝ₚ n)/p, 트립(BST+힙, split/merge), 사용처: Linux rbtree, InnoDB, etcd bbolt, Redis ZSET, RocksDB memtable"
  ],
  "concl": "메모리 내 범용은 레드블랙, 디스크·대용량은 B+트리, 병행성과 구현 단순성은 스킵 리스트처럼 보장의 종류와 매체 특성으로 선택한다.",
  "kw": [
   "기대 높이",
   "AVL",
   "레드블랙",
   "회전",
   "B-트리",
   "디스크 접근",
   "스킵 리스트",
   "트립",
   "분할상환"
  ]
 },
 "rel": [
  "fd-search",
  "fd-amortized",
  "dt-randomized"
 ]
},
{
 "id": "fd-streaming",
 "s": "fd",
 "area": "탐색·해싱",
 "title": "확률적 자료구조와 스트림 알고리즘",
 "kw": [
  "블룸 필터",
  "위양성률",
  "Count-Min Sketch",
  "HyperLogLog",
  "저수지 샘플링",
  "Misra-Gries",
  "MinHash",
  "LSH"
 ],
 "cues": [
  [
   "블룸 필터의 위양성률 공식과 최적 해시 개수는?",
   "비트 m개, 원소 n개, 해시 k개일 때 위양성률 p ≈ (1 - e^(-kn/m))^k. 최적 k = (m/n) ln 2이고 그때 p ≈ 0.6185^(m/n). 1% 위양성에는 원소당 약 9.6비트, k = 7. 위음성은 없고 기본형은 삭제가 불가능하다(카운팅 블룸·쿠쿠 필터로 보완)."
  ],
  [
   "Count-Min Sketch의 크기와 오차 보장은?",
   "폭 w = ⌈e/ε⌉, 깊이 d = ⌈ln(1/δ)⌉의 카운터 행렬. 각 행의 해시 칸에 더하고 질의는 d개 칸의 최솟값. 추정값은 항상 참값 이상이고, 확률 1-δ 이상으로 참값 + εN 이하(N은 전체 빈도 합). 공간 O((1/ε) log(1/δ))."
  ],
  [
   "HyperLogLog의 원리와 표준오차는?",
   "해시값의 선행 0 개수가 k이면 대략 2^k개를 본 것이라는 관찰을 이용한다. 해시 상위 b비트로 m = 2^b개 레지스터를 나눠 각자 최대 선행 0 개수+1을 기록하고, 조화평균 α_m·m²/∑2^(-M[j])로 추정한다. 표준오차 1.04/√m. Redis는 16384개 레지스터로 12KB, 0.81%."
  ],
  [
   "저수지 샘플링(Algorithm R)이 균등한 이유는?",
   "i번째 원소를 확률 k/i로 저장소의 무작위 칸과 교체한다. 귀납법: i-1번째까지 각 원소가 저장소에 있을 확률이 k/(i-1)이면, i번째 단계 후에도 남을 확률은 k/(i-1) × (1 - (k/i)(1/k)) = k/i. 따라서 n개를 다 본 뒤 모든 원소의 포함 확률이 k/n이다."
  ],
  [
   "Misra-Gries 알고리즘의 보장은?",
   "카운터 k-1개로 스트림을 한 번 읽는다. 새 원소가 들어왔는데 자리가 없으면 모든 카운터를 1씩 줄인다. 빈도가 N/k를 넘는 원소는 반드시 남고, 각 추정값의 과소오차는 N/k 이하다(감소 연산 1회가 k개 발생을 지우므로 최대 N/k번)."
  ],
  [
   "MinHash와 LSH 밴딩은 어떻게 유사 문서를 찾나?",
   "무작위 해시로 집합의 최솟값을 고르면 Pr[min h(A) = min h(B)] = Jaccard(A, B). 서명 길이를 b밴드 × r행으로 나눠 한 밴드라도 같으면 후보로 삼으면 후보 확률이 1 - (1 - s^r)^b인 S자 곡선이 되어 임계 (1/b)^(1/r) 이상만 걸러낸다. 웹 문서·학습 데이터 중복 제거에 쓰인다."
  ]
 ],
 "notes": "## 1. 스트림 모델\n- 데이터를 한 번(또는 몇 번)만 순서대로 읽고, 메모리는 n보다 훨씬 작은 서브선형(polylog n 등)만 쓴다. 정확한 답 대신 (ε, δ) 보장: 확률 1-δ로 오차 ε 이내.\n- 해시를 '무작위 함수'로 쓰는 것이 공통 도구다(해싱 노트의 유니버설 해싱).\n\n| 구조 | 질의 | 공간 | 오차 성질 |\n|---|---|---|---|\n| 블룸 필터 | 포함 여부 | 원소당 1.44 log₂(1/p) 비트 | 위양성만, 위음성 없음 |\n| Count-Min | 빈도 | O((1/ε) log(1/δ)) | 과대추정만, ≤ εN |\n| HyperLogLog | 서로 다른 개수 | m개 × 6비트 | 표준오차 1.04/√m |\n| Misra-Gries | 빈발 항목 | k-1 카운터 | 과소추정 ≤ N/k |\n| 저수지 샘플링 | 균등 표본 | k | 정확한 균등 확률 |\n| MinHash | Jaccard 유사도 | 서명 k개 | 표준오차 √(J(1-J)/k) |\n\n## 2. 블룸 필터\n- 원소마다 k개 비트를 켜고, 질의 시 k개가 모두 1이면 '있을 수 있음'. 한 비트가 0으로 남을 확률 (1 - 1/m)^(kn) ≈ e^(-kn/m) → p ≈ (1 - e^(-kn/m))^k.\n- p를 k로 미분하면 최적 k = (m/n) ln 2, 이때 비트의 절반이 1. 1%면 원소당 9.6비트. 해시 k개는 h₁ + i·h₂ 두 개로 만들어도 점근적으로 같다(Kirsch–Mitzenmacher).\n\n~~~python\nimport hashlib, math\nclass Bloom:\n    def __init__(self, m, k):\n        self.m, self.k, self.bits = m, k, bytearray((m + 7) // 8)\n    def _idx(self, item):             # 이중 해싱 h1 + i·h2\n        d = hashlib.blake2b(str(item).encode(), digest_size=16).digest()\n        h1, h2 = int.from_bytes(d[:8], 'little'), int.from_bytes(d[8:], 'little') | 1\n        return [(h1 + i * h2) % self.m for i in range(self.k)]\n    def add(self, item):\n        for j in self._idx(item): self.bits[j >> 3] |= 1 << (j & 7)\n    def __contains__(self, item):\n        return all(self.bits[j >> 3] >> (j & 7) & 1 for j in self._idx(item))\n\nn = 20000\nfor bpe in (8, 10):\n    m = n * bpe; k = round(bpe * math.log(2))\n    bf = Bloom(m, k)\n    for i in range(n): bf.add(f'user{i}')\n    assert all(f'user{i}' in bf for i in range(n))       # 위음성 없음\n    fp = sum(f'other{i}' in bf for i in range(50000)) / 50000\n    print(f'm/n={bpe} k={k}: 실측 {fp:.4f} 이론 {(1 - math.exp(-k * n / m)) ** k:.4f}')\n# → m/n=8 k=6: 실측 0.0217 이론 0.0216\n# → m/n=10 k=7: 실측 0.0085 이론 0.0082\n~~~\n\n## 3. 빈도: Count-Min Sketch와 Misra-Gries\n- CMS: d행 × w열, 질의는 d칸의 최솟값. 한 행에서 다른 원소가 같은 칸에 더해지는 양의 기댓값 ≤ N/w = εN/e, 마르코프 부등식으로 한 행이 εN을 넘을 확률 ≤ 1/e, d행 모두 넘을 확률 ≤ e^(-d) = δ.\n- Misra-Gries: 결정적, 카운터 k-1개로 N/k 초과 빈발 항목을 놓치지 않는다(두 번째 패스로 정확 빈도 검증).\n\n~~~python\nimport random, math\nfrom collections import Counter\nrng = random.Random(11)\nN = 100000\nstream = [int(rng.paretovariate(0.8)) for _ in range(N)]   # 꼬리가 긴 분포\ntrue = Counter(stream)\neps, delta = 0.005, 0.01\nw, d = math.ceil(math.e / eps), math.ceil(math.log(1 / delta))\nsalts = [rng.getrandbits(64) for _ in range(d)]\nC = [[0] * w for _ in range(d)]\nfor x in stream:\n    for r in range(d): C[r][hash((salts[r], x)) % w] += 1\nest = lambda x: min(C[r][hash((salts[r], x)) % w] for r in range(d))\nerrs = [est(x) - c for x, c in true.items()]\nprint(f'CMS w={w} d={d}: 과소추정 {sum(e < 0 for e in errs)}건, 최대 과대오차 {max(errs)} (εN={eps * N:.0f})')\n# → CMS w=544 d=5: 과소추정 0건, 최대 과대오차 106 (εN=500)\n\ndef misra_gries(s, k):\n    cnt = {}\n    for x in s:\n        if x in cnt: cnt[x] += 1\n        elif len(cnt) < k - 1: cnt[x] = 1\n        else:\n            for y in list(cnt):\n                cnt[y] -= 1\n                if cnt[y] == 0: del cnt[y]\n    return cnt\nk = 20; mg = misra_gries(stream, k)\nheavy = [x for x, c in true.items() if c > N / k]\nprint(sorted(heavy), all(x in mg for x in heavy), max(true[x] - mg.get(x, 0) for x in true), N // k)\n# → [1, 2, 3, 4] True 1429 5000   (빈발 항목 모두 남음, 과소오차 1429 ≤ N/k)\n~~~\n\n## 4. 서로 다른 개수: HyperLogLog\n- 해시 상위 b비트로 레지스터 j를 고르고, 나머지 비트의 (선행 0 개수 + 1)의 최댓값을 M[j]에 기록. 추정 E = α_m·m²/∑2^(-M[j]), 작은 n에서는 선형 카운팅 m·ln(m/V)로 보정. 합집합은 레지스터별 max라서 분산 집계(파티션별 → 병합)가 쉽다.\n- HLL++(Google): 64비트 해시, 편향 보정, 희소 표현. BigQuery의 HLL_COUNT 함수군이 HyperLogLog++ 기반.\n\n~~~python\nimport hashlib, math\nh64 = lambda x: int.from_bytes(hashlib.blake2b(str(x).encode(), digest_size=8).digest(), 'big')\nclass HLL:\n    def __init__(self, b): self.b, self.m, self.M = b, 1 << b, [0] * (1 << b)\n    def add(self, x):\n        v = h64(x); j = v >> (64 - self.b)\n        w = v & ((1 << (64 - self.b)) - 1)\n        self.M[j] = max(self.M[j], (64 - self.b) - w.bit_length() + 1)\n    def count(self):\n        m = self.m\n        E = 0.7213 / (1 + 1.079 / m) * m * m / sum(2.0 ** -r for r in self.M)\n        z = self.M.count(0)\n        return m * math.log(m / z) if E <= 2.5 * m and z else E\nb = 10\nprint(f'm={1 << b}, 표준오차 {1.04 / math.sqrt(1 << b):.2%}')    # → m=1024, 표준오차 3.25%\nfor n in (1000, 30000, 200000):\n    h = HLL(b)\n    for i in range(n): h.add(i)\n    print(n, round(h.count()), f'{(h.count() - n) / n:+.2%}')\n# → 1000 991 -0.89% / 30000 30461 +1.54% / 200000 196807 -1.60%\n~~~\n\n## 5. 저수지 샘플링·MinHash·LSH\n- Algorithm R: i번째 원소를 확률 k/i로 교체 → 귀납법으로 모든 원소 포함 확률 k/n(cue 참고). 길이를 모르는 로그 스트림에서 균등 표본 추출.\n- MinHash: Pr[min h(A) = min h(B)] = J(A, B). LSH 밴딩(b밴드 × r행)의 후보 확률 1 - (1 - s^r)^b, 임계 ≈ (1/b)^(1/r). b = 32, r = 8이면 s = 0.5 → 0.118, s = 0.7 → 0.85로 S자 분리.\n\n## 6. 실무 연결·최신 동향\n- Redis: PFADD/PFCOUNT/PFMERGE(HLL, 최대 12KB·표준오차 0.81%, 16384 레지스터 × 6비트). Cassandra·RocksDB는 SSTable마다 블룸 필터를 둬 없는 키의 디스크 읽기를 건너뛴다.\n- 네트워크·관측: 대역폭 상위 사용자(heavy hitter)를 CMS·Misra-Gries로, 고유 방문자·카디널리티 폭증 감지를 HLL로. LLM 학습 데이터의 근사 중복 제거에 MinHash LSH가 널리 쓰인다.\n\n> 기술사 포인트: 확률적 자료구조는 \"무엇을 포기하고(정확성·삭제) 무엇을 얻나(메모리 서브선형·병합 가능)\"를 오차 공식(블룸 p, CMS εN·δ, HLL 1.04/√m)과 함께 비교표로 쓰고, Redis·LSM 트리 등 사용처로 마무리한다.",
 "sum": "스트림 알고리즘은 한 번 읽기와 서브선형 메모리로 (ε, δ) 근사 답을 준다. 블룸 필터는 위음성 없는 포함 질의(최적 k = (m/n) ln 2), Count-Min은 과대추정 εN 이내의 빈도, HyperLogLog는 표준오차 1.04/√m의 카디널리티, 저수지 샘플링은 균등 표본, MinHash·LSH는 유사도 검색을 제공한다.",
 "essay": {
  "q": "확률적 자료구조와 스트림 알고리즘에 대하여 가. 스트림 모델과 (ε, δ) 근사의 의미 나. 블룸 필터·Count-Min Sketch·HyperLogLog의 원리와 오차 공식 다. 저수지 샘플링의 정당성과 실무 적용 사례(Redis, LSM 트리, 중복 제거)를 설명하시오.",
  "intro": "데이터가 메모리보다 크거나 무한히 흘러드는 환경에서는 정확한 답 대신 오차가 보장된 근사 답을 서브선형 메모리로 구하는 것이 현실적인 설계다.",
  "body": [
   "스트림 모델: 한 번 읽기, 서브선형 메모리, 확률 1-δ로 오차 ε 이내; 해시를 무작위 함수로 사용",
   "블룸 필터 p ≈ (1-e^(-kn/m))^k, 최적 k = (m/n) ln 2, 1%에 9.6비트; Count-Min w = e/ε, d = ln(1/δ), 과대추정 ≤ εN",
   "HyperLogLog: 선행 0 개수, 레지스터 m개 조화평균, 표준오차 1.04/√m, 병합 가능(Redis 12KB 0.81%, BigQuery HLL++)",
   "저수지 샘플링 Algorithm R 귀납 증명(k/n), Misra-Gries N/k 보장, MinHash·LSH S자 곡선; Cassandra·RocksDB 블룸 필터, 중복 제거"
  ],
  "concl": "확률적 자료구조는 정확성을 일부 포기하는 대신 메모리·병합성을 얻으므로, 허용 오차와 오차 방향(위양성·과대추정)을 업무 요구에 맞춰 고른다.",
  "kw": [
   "스트림 모델",
   "블룸 필터",
   "위양성률",
   "최적 k",
   "Count-Min",
   "HyperLogLog",
   "1.04/√m",
   "저수지 샘플링",
   "MinHash"
  ]
 },
 "rel": [
  "fd-hashing",
  "dt-randomized",
  "ap-graph-apps"
 ]
}
);
