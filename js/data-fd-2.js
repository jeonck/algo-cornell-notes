/* 알고리즘 코넬 노트 데이터 (fd2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "fd-elem-sort",
 "s": "fd",
 "area": "정렬",
 "title": "기본 정렬: 선택·삽입·버블·셸",
 "kw": [
  "선택 정렬",
  "삽입 정렬",
  "버블 정렬",
  "셸 정렬",
  "역순쌍",
  "안정 정렬",
  "제자리 정렬",
  "간격열"
 ],
 "cues": [
  [
   "선택·삽입·버블 정렬의 최선·평균·최악 시간과 교환(이동) 횟수 특징은?",
   "선택 정렬은 입력과 무관하게 비교 n(n−1)/2, 교환 최대 n−1회로 Θ(n²)이다. 삽입 정렬은 최선(정렬됨) Θ(n), 평균·최악 Θ(n²)이며 이동 횟수가 역순쌍 수와 같다. 버블 정렬은 조기 종료를 넣으면 최선 Θ(n), 평균·최악 Θ(n²)이고 교환 횟수도 역순쌍 수와 같다."
  ],
  [
   "삽입 정렬이 O(n + I)(I = 역순쌍 수)인 이유는?",
   "삽입 정렬에서 원소 하나를 한 칸 미는 이동은 인접한 역순쌍 정확히 하나를 없앤다. 따라서 총 이동 = I, 비교는 이동 + 최대 (n−1)이므로 Θ(n + I)이다. 거의 정렬된 입력(I = O(n))에서는 선형 시간이 된다."
  ],
  [
   "인접 원소 교환만 하는 정렬은 평균 Ω(n²)일 수밖에 없는 이유는?",
   "무작위 순열의 역순쌍 수 기댓값은 각 쌍이 역순일 확률 1/2이므로 n(n−1)/4이다. 인접 교환 한 번은 역순쌍을 최대 1개만 줄이므로 평균 Ω(n²) 교환이 필요하다. 셸 정렬처럼 멀리 떨어진 원소를 교환해야 이 한계를 넘는다."
  ],
  [
   "안정 정렬·제자리 정렬·적응형 정렬의 정의와 네 알고리즘의 해당 여부는?",
   "안정 정렬은 같은 키의 입력 순서를 유지, 제자리(in-place)는 O(1) 보조 공간, 적응형은 입력이 정렬에 가까울수록 빨라지는 성질이다. 삽입·버블은 안정·제자리·적응형, 선택은 제자리지만 불안정·비적응, 셸은 제자리지만 불안정이다."
  ],
  [
   "셸 정렬의 간격열(Shell·Knuth·Ciura 등)에 따른 복잡도 차이는?",
   "① Shell 원본 n/2, n/4, …, 1은 최악 Θ(n²) ② Hibbard 2ᵏ−1, Knuth (3ᵏ−1)/2(1, 4, 13, 40…)는 최악 O(n^1.5) ③ Sedgewick 계열 O(n^(4/3)) ④ Pratt 2ᵖ3^q는 Θ(n log² n) ⑤ Ciura(2001) 1, 4, 10, 23, 57, 132, 301, 701은 실험상 평균 비교가 가장 적지만 이론 분석은 미해결이다."
  ],
  [
   "하이브리드 정렬이 작은 구간(보통 수십 개 이하)에서 삽입 정렬로 바꾸는 이유는?",
   "점근 복잡도는 나쁘지만 상수가 매우 작다. ① 재귀·함수 호출이 없고 ② 연속 메모리를 순차 접근해 캐시·분기 예측에 유리하며 ③ 퀵 정렬 분할 뒤 구간이 거의 정렬돼 있어 O(n + I) 이점이 크다. Timsort·Introsort·pdqsort 모두 이 구조를 쓴다."
  ]
 ],
 "notes": "## 1. 개념과 용어\n- 정렬은 키 비교 기반 알고리즘 분석의 기본 문제다. 기본 정렬 네 가지는 Θ(n²)급이지만, 소규모·거의 정렬된 입력에서는 실무 하이브리드 정렬의 부품으로 지금도 쓰인다.\n- 판단 기준 4가지: ① 시간(비교·교환·이동 횟수) ② 보조 공간(제자리 여부) ③ 안정성(같은 키의 입력 순서 유지) ④ 적응성(입력 정렬도에 따른 속도 변화).\n- 역순쌍(inversion): i < j 인데 a[i] > a[j] 인 쌍. 정렬도를 재는 척도로, 0이면 정렬됨, 최대 n(n−1)/2(역순).\n\n## 2. 동작 원리와 루프 불변식\n- 선택(selection): i번째 패스에서 [i..n−1]의 최솟값을 찾아 a[i]와 교환. 불변식 \"a[0..i−1]은 전체에서 가장 작은 i개가 정렬된 상태\". 먼 거리 교환 때문에 불안정.\n- 삽입(insertion): a[i]를 정렬된 앞부분 a[0..i−1]에 끼워 넣음. 불변식 \"a[0..i−1]은 원래 앞 i개를 정렬한 것\". 같은 값은 넘지 않으므로(≤에서 멈춤) 안정.\n- 버블(bubble): 인접 쌍을 비교·교환해 큰 값을 뒤로 밀어냄. 마지막 교환 위치를 기억하면 범위를 줄이고, 교환이 없으면 조기 종료.\n- 셸(Shell, 1959): 간격 h로 떨어진 원소끼리 삽입 정렬(h-정렬)을 하고 h를 줄여 마지막에 h=1. 멀리 있는 원소를 한 번에 크게 옮겨 역순쌍을 여러 개씩 없앤다. \"h-정렬된 배열을 k-정렬해도 h-정렬이 유지된다\"는 정리가 정당성의 핵심.\n\n| 알고리즘 | 최선 | 평균 | 최악 | 교환·이동 | 안정 | 제자리 | 적응형 |\n|---|---|---|---|---|---|---|---|\n| 선택 | Θ(n²) | Θ(n²) | Θ(n²) | 최대 n−1 교환 | ✗ | ✓ | ✗ |\n| 삽입 | Θ(n) | Θ(n²) | Θ(n²) | 이동 = I | ✓ | ✓ | ✓ |\n| 버블(조기 종료) | Θ(n) | Θ(n²) | Θ(n²) | 교환 = I | ✓ | ✓ | ✓ |\n| 셸(Knuth 간격) | Θ(n log n) | 실험상 약 n^1.25 | O(n^1.5) | 간격열 의존 | ✗ | ✓ | 일부 |\n\n~~~python\nimport random\n\ndef selection_sort(a):\n    a = a[:]; cmp = swp = 0\n    for i in range(len(a) - 1):\n        m = i\n        for j in range(i + 1, len(a)):\n            cmp += 1\n            if a[j] < a[m]:\n                m = j\n        if m != i:\n            a[i], a[m] = a[m], a[i]; swp += 1\n    return a, cmp, swp\n\ndef insertion_sort(a):\n    a = a[:]; cmp = mov = 0\n    for i in range(1, len(a)):\n        x, j = a[i], i - 1\n        while j >= 0:\n            cmp += 1\n            if a[j] <= x:          # 같은 값은 넘지 않음 → 안정\n                break\n            a[j + 1] = a[j]; mov += 1; j -= 1\n        a[j + 1] = x\n    return a, cmp, mov\n\ndef bubble_sort(a):\n    a = a[:]; cmp = swp = 0\n    n = len(a)\n    while n > 1:\n        last = 0                   # 마지막 교환 위치(조기 종료 + 범위 축소)\n        for j in range(1, n):\n            cmp += 1\n            if a[j - 1] > a[j]:\n                a[j - 1], a[j] = a[j], a[j - 1]; swp += 1; last = j\n        n = last\n    return a, cmp, swp\n\ndata = [5, 2, 4, 6, 1, 3]          # 역순쌍 I = 9\nfor f in (selection_sort, insertion_sort, bubble_sort):\n    print(f.__name__, f(data))\n# → selection_sort ([1, 2, 3, 4, 5, 6], 15, 3)\n# → insertion_sort ([1, 2, 3, 4, 5, 6], 12, 9)\n# → bubble_sort ([1, 2, 3, 4, 5, 6], 14, 9)\n\nrandom.seed(1)\nfor _ in range(300):\n    xs = [random.randint(0, 9) for _ in range(random.randint(0, 20))]\n    for f in (selection_sort, insertion_sort, bubble_sort):\n        assert f(xs)[0] == sorted(xs)\nprint('무작위 300건 검증 OK')   # → 무작위 300건 검증 OK\n~~~\n\n## 3. 역순쌍과 삽입 정렬 O(n + I)\n- 삽입 정렬의 한 칸 이동은 인접 역순쌍 하나를 정확히 제거 → 이동 수 = I, 비교 수 ≤ I + (n−1).\n- 무작위 순열의 E[I] = n(n−1)/4 → 인접 교환 기반 정렬(삽입·버블)은 평균 Ω(n²). 이 하한을 깨려면 먼 거리 교환(셸·퀵·힙)이나 분할(합병)이 필요하다.\n\n~~~python\nimport random\n\ndef inversions(a):                 # O(n²) 정의 그대로 센 역순쌍 수\n    return sum(a[i] > a[j] for i in range(len(a)) for j in range(i + 1, len(a)))\n\ndef insertion_moves(a):            # 삽입 정렬의 (이동, 비교) 횟수\n    a = a[:]; mov = cmp = 0\n    for i in range(1, len(a)):\n        x, j = a[i], i - 1\n        while j >= 0:\n            cmp += 1\n            if a[j] <= x: break\n            a[j + 1] = a[j]; j -= 1; mov += 1\n        a[j + 1] = x\n    return mov, cmp\n\nrandom.seed(7)\nn = 400\ncases = {'정렬됨': list(range(n)), '거의 정렬': list(range(n)),\n         '무작위': random.sample(range(n), n), '역순': list(range(n, 0, -1))}\na = cases['거의 정렬']\nfor _ in range(10):                # 인접 교환 10회로 살짝 흐트러뜨림\n    i = random.randrange(n - 1); a[i], a[i + 1] = a[i + 1], a[i]\nfor name, xs in cases.items():\n    I = inversions(xs); mov, cmp = insertion_moves(xs)\n    assert mov == I                # 이동 횟수 = 역순쌍 수 (정확히 일치)\n    print(f'{name:5}: I={I:6}  이동={mov:6}  비교={cmp:6}')\n# → 정렬됨  : I=     0  이동=     0  비교=   399\n# → 거의 정렬: I=    10  이동=    10  비교=   409\n# → 무작위  : I= 39425  이동= 39425  비교= 39817   (n(n−1)/4 = 39900)\n# → 역순   : I= 79800  이동= 79800  비교= 79800\n~~~\n\n## 4. 셸 정렬 간격열 비교\n| 간격열 | 예 | 최악 복잡도 |\n|---|---|---|\n| Shell(1959) | n/2, n/4, …, 1 | Θ(n²) (짝수 간격끼리만 섞임) |\n| Hibbard(1963) | 1, 3, 7, 15 (2ᵏ−1) | Θ(n^1.5) |\n| Knuth(1973) | 1, 4, 13, 40 (3h+1) | O(n^1.5) |\n| Sedgewick(1986) | 1, 8, 23, 77, 281 | O(n^(4/3)) |\n| Pratt(1971) | 2ᵖ3^q (1,2,3,4,6,8,9…) | Θ(n log² n), 패스가 많아 실측은 느림 |\n| Ciura(2001) | 1, 4, 10, 23, 57, 132, 301, 701 | 실험적 최적, 분석 미해결 |\n\n~~~python\nimport math, random\n\ndef shell_sort(a, gaps):\n    a = a[:]; cmp = 0\n    for h in gaps:                         # 큰 간격 → 1 (마지막은 반드시 1)\n        for i in range(h, len(a)):         # 간격 h 삽입 정렬\n            x, j = a[i], i\n            while j >= h:\n                cmp += 1\n                if a[j - h] <= x: break\n                a[j] = a[j - h]; j -= h\n            a[j] = x\n    return a, cmp\n\ndef shell_gaps(n):                         # Shell: n/2, n/4, ..., 1\n    g, h = [], n // 2\n    while h: g.append(h); h //= 2\n    return g\n\ndef knuth_gaps(n):                         # Knuth: 1, 4, 13, 40, ... (3h+1), h < n/3\n    g, h = [], 1\n    while h < max(n // 3, 2): g.append(h); h = 3 * h + 1\n    return g[::-1]\n\ndef ciura_gaps(n):                         # Ciura 실험 간격열 + 2.25배 외삽\n    g = [1, 4, 10, 23, 57, 132, 301, 701]\n    while g[-1] * 2.25 < n: g.append(int(g[-1] * 2.25))\n    return [x for x in g if x < n][::-1]\n\nrandom.seed(3)\nn = 5000\nxs = [random.random() for _ in range(n)]\nprint('Knuth 간격:', knuth_gaps(n))       # → Knuth 간격: [1093, 364, 121, 40, 13, 4, 1]\nfor name, gf in [('Shell n/2', shell_gaps), ('Knuth 3h+1', knuth_gaps), ('Ciura', ciura_gaps)]:\n    out, cmp = shell_sort(xs, gf(n))\n    assert out == sorted(xs)\n    print(f'{name:10} 비교 {cmp:7}  (n log₂n ≈ {n * math.log2(n):.0f})')\n# → Shell n/2  비교  115272  (n log₂n ≈ 61439)\n# → Knuth 3h+1 비교  103857  (n log₂n ≈ 61439)\n# → Ciura      비교   86013  (n log₂n ≈ 61439)\n~~~\n\n## 5. 실무 연결·최신 동향\n- 하이브리드 정렬의 부품: Timsort는 minrun(32~64) 길이까지 이진 삽입 정렬로 런을 늘리고, Introsort·pdqsort는 작은 구간(보통 수십 개 이하)을 삽입 정렬로 마무리한다(상세는 실무 정렬 노트).\n- 선택 정렬은 교환(쓰기)이 최대 n−1회라 쓰기 비용이 큰 매체(플래시·EEPROM)에서 쓰기 횟수 최소화 논거로 거론된다.\n- 셸 정렬은 재귀·추가 메모리 없이 코드가 짧아 임베디드·부트로더처럼 스택이 작은 환경에서 선택지가 된다.\n- 버블 정렬은 교육용 외 실무 가치가 거의 없다. \"거의 정렬됨\" 판정이 필요하면 삽입 정렬이 같은 적응성을 더 적은 교환으로 준다.\n\n> 기술사 포인트: 표(최선·평균·최악·안정·제자리·적응) + \"이동 수 = 역순쌍 수 → 인접 교환 정렬 평균 Ω(n²)\" 논증을 쓰고, 셸 정렬은 간격열별 복잡도로 차별화하라. 결론은 \"단독 사용이 아니라 하이브리드 정렬의 소규모 구간 처리기\"로 맺는다.",
 "sum": "선택·삽입·버블은 Θ(n²)이지만 삽입·버블은 이동(교환) 수가 역순쌍 수 I와 같아 삽입 정렬은 Θ(n + I)의 적응형·안정 정렬이다. 인접 교환만으로는 평균 Ω(n²)을 넘을 수 없어 셸 정렬은 먼 거리 h-정렬로 이를 깨며, 복잡도는 간격열(Θ(n²)~Θ(n log² n))이 결정한다. 실무에서는 하이브리드 정렬의 소규모 구간 처리기로 쓰인다.",
 "essay": {
  "q": "기본 정렬 알고리즘에 대하여 가. 선택·삽입·버블 정렬의 동작 원리와 복잡도·안정성 비교 나. 역순쌍(inversion)을 이용한 삽입 정렬의 복잡도 분석과 인접 교환 정렬의 하한 다. 셸 정렬의 간격열별 복잡도와 실무 하이브리드 정렬에서 기본 정렬의 역할",
  "intro": "기본 정렬은 Θ(n²)이지만 적응성·안정성·작은 상수 덕분에 현대 하이브리드 정렬의 소규모 구간 처리기로 쓰인다.",
  "body": [
   "선택(최소 교환 n−1, 불안정)·삽입(적응·안정)·버블(조기 종료) 동작과 루프 불변식, 최선·평균·최악·안정·제자리 비교표",
   "삽입 정렬 이동 수 = 역순쌍 수 I → Θ(n + I), 무작위 E[I] = n(n−1)/4 → 인접 교환 정렬 평균 Ω(n²) 증명",
   "셸 정렬 h-정렬 원리와 간격열(Shell Θ(n²), Knuth O(n^1.5), Sedgewick O(n^(4/3)), Pratt Θ(n log² n), Ciura 실험 최적) 표와 비교 횟수 실측",
   "Timsort minrun·Introsort·pdqsort의 소규모 구간 삽입 정렬, 쓰기 최소화(선택), 임베디드(셸) 활용"
  ],
  "concl": "알고리즘 선택은 점근 복잡도만이 아니라 입력 정렬도·크기·상수·안정성 요구로 결정해야 하며, 기본 정렬은 그 \"작은 n\" 영역의 최적 부품이다.",
  "kw": [
   "역순쌍",
   "O(n + I)",
   "안정 정렬",
   "제자리",
   "적응형",
   "h-정렬",
   "간격열",
   "Ω(n²)",
   "하이브리드"
  ]
 },
 "rel": [
  "fd-hybrid-sort",
  "fd-lowerbound",
  "fd-correctness"
 ]
},
{
 "id": "fd-merge-sort",
 "s": "fd",
 "area": "정렬",
 "title": "합병 정렬과 외부 정렬",
 "kw": [
  "합병 정렬",
  "분할정복",
  "안정 정렬",
  "보조 공간",
  "역순쌍 세기",
  "외부 정렬",
  "대체 선택",
  "k-way 합병"
 ],
 "cues": [
  [
   "합병 정렬의 점화식과 시간 복잡도, 그리고 최선·최악이 같은 이유는?",
   "T(n) = 2T(n/2) + Θ(n)이며 마스터 정리 2번 경우로 Θ(n log n)이다. 분할은 항상 절반이고 합병은 입력 순서와 무관하게 두 리스트를 끝까지 훑으므로(비교 수만 n/2~n−1로 변동) 최선·평균·최악 모두 Θ(n log n)이다."
  ],
  [
   "합병 정렬이 안정 정렬이 되는 조건과 보조 공간은?",
   "합병에서 두 값이 같을 때 왼쪽(앞쪽) 원소를 먼저 내보내면(≤ 비교) 안정하다. 배열 구현은 합병용 O(n) 보조 배열과 재귀 스택 O(log n)이 필요하고, 연결 리스트는 포인터만 바꾸면 되어 O(1) 보조 공간(재귀 시 O(log n))으로 가능하다."
  ],
  [
   "하향식(top-down)과 상향식(bottom-up) 합병 정렬의 차이는?",
   "하향식은 재귀로 반씩 나눈 뒤 합병하고, 상향식은 크기 1, 2, 4, …의 인접 구간을 반복문으로 합병한다. 복잡도는 같지만 상향식은 재귀가 없어 스택 걱정이 없고, 연결 리스트·외부 정렬·병렬화에 자연스럽다."
  ],
  [
   "합병 정렬로 역순쌍 수를 O(n log n)에 세는 원리는?",
   "합병 중 오른쪽 원소 R[j]가 왼쪽 원소보다 먼저 나가면, 왼쪽에 남아 있는 len(L) − i개 모두가 R[j]보다 크므로 그만큼 역순쌍을 더한다. 전체 역순쌍 = 왼쪽 내부 + 오른쪽 내부 + 교차 쌍이다. 순위 상관(켄달 타우)·추천 유사도 계산에 쓰인다."
  ],
  [
   "외부 정렬의 두 단계와 대체 선택(replacement selection)의 효과는?",
   "① 런 생성: 메모리 M에 들어가는 만큼 정렬해 디스크에 런을 쓴다 ② 합병: k-way 합병을 반복한다. 대체 선택은 힙에서 최솟값을 내보내며 새 입력이 방금 출력값 이상이면 같은 런에 넣어, 무작위 입력에서 평균 런 길이가 2M(Knuth의 눈 치우기 비유)이 되고 이미 정렬된 입력은 런 1개가 된다."
  ],
  [
   "외부 정렬의 디스크 I/O 횟수와 k 선택의 트레이드오프는?",
   "런 R개, 블록 수 N/B일 때 패스 수는 1 + ⌈log_k R⌉, I/O는 약 2(N/B)(1 + ⌈log_k R⌉) 블록이다. k를 키우면 패스는 줄지만 버퍼 하나 크기 M/(k+1)이 작아져 탐색(seek)이 늘고 힙 비교 log₂ k가 늘어난다. 테이프 수가 적을 때는 다단계(polyphase) 합병으로 테이프를 놀리지 않는다."
  ]
 ],
 "notes": "## 1. 개념\n- 합병 정렬(merge sort, 폰 노이만 1945)은 분할정복의 전형: ① 분할(반으로) ② 정복(재귀 정렬) ③ 결합(두 정렬 리스트 합병, Θ(n)).\n- 최악에도 Θ(n log n)이 보장되는 안정 정렬. 대가는 배열에서 O(n) 보조 공간.\n- 합병은 순차 접근만 하므로 연결 리스트·디스크·테이프·네트워크 스트림처럼 임의 접근이 비싼 매체에 맞는다 → 외부 정렬의 기본 골격.\n\n## 2. 동작 원리\n- 합병 불변식: out에는 L[0..i)와 R[0..j)가 정렬된 채 들어 있고, 모두 L[i..]·R[j..]의 어떤 값보다 작거나 같다.\n- 하향식은 재귀 트리의 후위 순회 순서로 합병, 상향식은 폭 w = 1, 2, 4, …로 인접 구간을 합병한다.\n\n~~~python\ndef merge(L, R, key=lambda x: x):\n    out, i, j = [], 0, 0\n    while i < len(L) and j < len(R):\n        if key(L[i]) <= key(R[j]):     # <= : 같으면 왼쪽 먼저 → 안정 정렬\n            out.append(L[i]); i += 1\n        else:\n            out.append(R[j]); j += 1\n    return out + L[i:] + R[j:]\n\ndef merge_sort_td(a, depth=0):         # 하향식(top-down): 반으로 나눠 재귀\n    if len(a) <= 1:\n        return a\n    m = len(a) // 2\n    L, R = merge_sort_td(a[:m], depth + 1), merge_sort_td(a[m:], depth + 1)\n    out = merge(L, R)\n    print('  ' * depth + f'{L} + {R} → {out}')\n    return out\n\ndef merge_sort_bu(a, key=lambda x: x, trace=False):   # 상향식(bottom-up): 폭 1,2,4,...\n    a, w = list(a), 1\n    while w < len(a):\n        nxt = []\n        for i in range(0, len(a), 2 * w):\n            nxt += merge(a[i:i + w], a[i + w:i + 2 * w], key)\n        a = nxt\n        if trace: print(f'폭 {w} 합병 후: {a}')\n        w *= 2\n    return a\n\nmerge_sort_td([38, 27, 43, 3, 9, 82, 10])\nprint('---')\nmerge_sort_bu([38, 27, 43, 3, 9, 82, 10], trace=True)\nrecs = [('kim', 90), ('lee', 85), ('park', 90), ('choi', 85)]\nprint(merge_sort_bu(recs, key=lambda r: r[1]))   # 같은 점수는 입력 순서 유지\n# 출력:\n#     [27] + [43] → [27, 43]\n#   [38] + [27, 43] → [27, 38, 43]\n#     [3] + [9] → [3, 9]\n#     [82] + [10] → [10, 82]\n#   [3, 9] + [10, 82] → [3, 9, 10, 82]\n# [27, 38, 43] + [3, 9, 10, 82] → [3, 9, 10, 27, 38, 43, 82]\n# ---\n# 폭 1 합병 후: [27, 38, 3, 43, 9, 82, 10]\n# 폭 2 합병 후: [3, 27, 38, 43, 9, 10, 82]\n# 폭 4 합병 후: [3, 9, 10, 27, 38, 43, 82]\n# [('lee', 85), ('choi', 85), ('kim', 90), ('park', 90)]\n~~~\n\n## 3. 복잡도와 정당성\n- T(n) = 2T(n/2) + Θ(n) → 재귀 트리 높이 log₂ n, 층마다 Θ(n) → Θ(n log n). 최악 비교 수는 n⌈log₂ n⌉ − 2^⌈log₂ n⌉ + 1로 하한 log₂ n! ≈ n log₂ n − 1.44n에 매우 가깝다.\n- 정당성: 합병의 루프 불변식 + 길이에 대한 강한 귀납법(길이 ≤ 1은 정렬됨, 두 정렬 리스트의 합병은 정렬됨).\n- 공간: 배열 O(n) 보조 + O(log n) 스택. 제자리 합병(블록 합병 등)은 가능하지만 상수가 커서 드물다.\n\n| 변형 | 보조 공간 | 특징 | 쓰임 |\n|---|---|---|---|\n| 하향식 배열 | O(n) + O(log n) 스택 | 구현이 직관적 | 교재·일반 |\n| 상향식 배열 | O(n) | 재귀 없음, 폭 단위 | 외부 정렬·병렬 |\n| 연결 리스트 | O(1) (상향식) | 포인터만 재연결 | 리눅스 커널 list_sort |\n| 자연 합병 | O(n) | 이미 있는 오름차순 런 활용, 적응형 | Timsort의 기반 |\n\n## 4. 응용: 역순쌍 세기\n~~~python\nimport random\n\ndef sort_count(a):                     # (정렬된 리스트, 역순쌍 수) — O(n log n)\n    if len(a) <= 1:\n        return a, 0\n    m = len(a) // 2\n    L, x = sort_count(a[:m]); R, y = sort_count(a[m:])\n    out, i, j, inv = [], 0, 0, x + y\n    while i < len(L) and j < len(R):\n        if L[i] <= R[j]:\n            out.append(L[i]); i += 1\n        else:                          # R[j]가 먼저 나가면 L에 남은 len(L)-i개와 모두 역순\n            out.append(R[j]); j += 1; inv += len(L) - i\n    return out + L[i:] + R[j:], inv\n\nprint(sort_count([2, 4, 1, 3, 5])[1])  # → 3   (2>1, 4>1, 4>3)\nrandom.seed(11)\nfor _ in range(200):\n    a = [random.randint(0, 20) for _ in range(random.randint(0, 40))]\n    brute = sum(a[i] > a[j] for i in range(len(a)) for j in range(i + 1, len(a)))\n    assert sort_count(a) == (sorted(a), brute)\nprint('브루트포스 O(n²)와 200건 일치')    # → 브루트포스 O(n²)와 200건 일치\n~~~\n\n## 5. 외부 정렬(external sort)\n- 데이터 N이 메모리 M보다 클 때. 비용 척도는 비교가 아니라 블록(크기 B) I/O 횟수.\n- ① 런 생성: 내부 정렬이면 런 ⌈N/M⌉개. 대체 선택은 힙으로 출력하면서 새 입력이 방금 출력값 이상이면 현재 런에 합류 → 무작위 입력 평균 런 길이 2M, 정렬된 입력이면 런 1개.\n- ② k-way 합병: 패스 ⌈log_k R⌉회, 총 I/O ≈ 2(N/B)(1 + ⌈log_k R⌉). k ≈ M/B − 1까지 키울 수 있지만 버퍼가 작아지면 탐색 비용이 커진다.\n- 다단계(polyphase) 합병: 테이프 T개로 런을 피보나치 수열 비율로 분배해 매 단계 T−1개 테이프를 합병하는 고전 기법.\n\n~~~python\nimport heapq, math, random\n\ndef replacement_selection(stream, M):\n    # 메모리에 M개만 두고 런(run)을 만든다. 힙 원소 = (런 번호, 값)\n    it = iter(stream)\n    heap = [(0, x) for _, x in zip(range(M), it)]\n    heapq.heapify(heap)\n    runs, cur = [[]], 0\n    while heap:\n        r, x = heapq.heappop(heap)\n        if r != cur:                   # 현재 런에 넣을 수 있는 값이 바닥남 → 새 런\n            runs.append([]); cur = r\n        runs[-1].append(x)\n        nxt = next(it, None)\n        if nxt is not None:            # 방금 내보낸 값보다 작으면 다음 런으로 미룸\n            heapq.heappush(heap, (r if nxt >= x else r + 1, nxt))\n    return runs\n\nrandom.seed(5)\nN, M = 100_000, 1_000\ndata = [random.random() for _ in range(N)]\nruns = replacement_selection(data, M)\nassert all(r == sorted(r) for r in runs)\nprint(f'런 {len(runs)}개, 평균 길이 {N / len(runs):.0f} (≈ 2M = {2 * M})')\nnaive = math.ceil(N / M)               # 메모리 M개씩 잘라 내부 정렬하면 런 N/M개\nk = 4                                  # 4-way 합병(입력 버퍼 4개 + 출력 버퍼 1개)\nfor name, R in [('내부 정렬 런', naive), ('대체 선택 런', len(runs))]:\n    print(f'{name}: 런 {R}개 → {k}-way 합병 패스 {math.ceil(math.log(R, k))}회')\nmerged = list(heapq.merge(*runs))      # 표준 라이브러리 k-way 합병(힙 기반)\nassert merged == sorted(data)\nprint('k-way 합병 결과 정렬 확인')\n# 출력:\n# 런 51개, 평균 길이 1961 (≈ 2M = 2000)\n# 내부 정렬 런: 런 100개 → 4-way 합병 패스 4회\n# 대체 선택 런: 런 51개 → 4-way 합병 패스 3회\n# k-way 합병 결과 정렬 확인\n~~~\n\n## 6. 실무 연결·최신 동향\n- PostgreSQL: work_mem을 넘는 정렬은 EXPLAIN에 \"external merge\"로 나온다. 9.6에서 런 생성을 대체 선택 대신 퀵 정렬로 바꿨는데(CPU 캐시 효율), 2M 런의 이론적 이점보다 캐시 지역성이 더 중요해진 사례다. 15에서는 테이프 합병을 다단계 합병에서 k-way 합병으로 바꿔 대용량 정렬 I/O를 줄였다.\n- LSM 트리(RocksDB·Cassandra) 컴팩션은 정렬된 SSTable들의 k-way 합병이다. MapReduce·Spark의 셔플 sort-merge도 같은 구조.\n- 리눅스 커널 list_sort는 연결 리스트용 상향식 합병 정렬(안정)이고, GNU sort는 메모리를 넘으면 임시 파일 런을 만들어 합병한다.\n\n> 기술사 포인트: 점화식 → Θ(n log n) 보장·안정·O(n) 공간의 3요소를 먼저 쓰고, 외부 정렬은 \"런 생성(대체 선택 2M) + k-way 합병 + I/O 공식 2(N/B)(1+⌈log_k R⌉)\"를 그림·표로 보여라. PostgreSQL 사례로 \"이론(2M 런) vs 하드웨어(캐시)\"의 견해를 덧붙이면 차별화된다.",
 "sum": "합병 정렬은 T(n)=2T(n/2)+Θ(n)으로 최악에도 Θ(n log n)을 보장하는 안정 정렬이며, 배열은 O(n) 보조 공간, 연결 리스트는 O(1)로 구현된다. 순차 접근만 쓰므로 외부 정렬의 골격이 되어, 대체 선택으로 평균 2M 길이 런을 만들고 k-way 합병으로 패스 수 ⌈log_k R⌉, I/O 약 2(N/B)(1+⌈log_k R⌉)에 정렬한다.",
 "essay": {
  "q": "합병 정렬에 대하여 가. 하향식·상향식 동작 원리와 복잡도·안정성 분석 나. 합병 정렬을 이용한 역순쌍 계산 다. 대용량 데이터의 외부 정렬 절차(런 생성·대체 선택·k-way 합병)와 디스크 I/O 분석",
  "intro": "합병 정렬은 최악 Θ(n log n)을 보장하는 안정 분할정복 정렬로, 순차 접근 특성 때문에 메모리를 넘는 데이터의 외부 정렬과 LSM 컴팩션의 기반이 된다.",
  "body": [
   "분할·정복·합병 3단계, 하향식(재귀)·상향식(폭 1,2,4…) 비교, 합병 루프 불변식과 ≤ 비교에 의한 안정성",
   "T(n)=2T(n/2)+Θ(n) → Θ(n log n), 최악 비교 n⌈log n⌉−2^⌈log n⌉+1, 보조 공간 O(n)·연결 리스트 O(1)",
   "역순쌍 세기: 오른쪽 원소가 먼저 나갈 때 len(L)−i 누적, O(n log n), 켄달 타우·추천 활용",
   "외부 정렬: 런 생성(내부 정렬 N/M개 vs 대체 선택 평균 2M), k-way 합병 패스 ⌈log_k R⌉, I/O 2(N/B)(1+⌈log_k R⌉), 다단계 합병",
   "실무: PostgreSQL external merge(9.6 퀵 정렬 런, 15 k-way 합병), LSM 컴팩션, Spark 셔플"
  ],
  "concl": "외부 정렬 설계의 핵심은 비교 횟수가 아니라 패스 수와 I/O이며, 하드웨어(캐시·SSD) 변화에 따라 런 생성 전략도 바뀐다는 점을 이해해야 한다.",
  "kw": [
   "T(n)=2T(n/2)+n",
   "안정",
   "보조 공간",
   "역순쌍",
   "런 생성",
   "대체 선택",
   "2M",
   "k-way 합병",
   "I/O"
  ]
 },
 "rel": [
  "dt-divide",
  "fd-recurrence",
  "fd-hybrid-sort"
 ]
},
{
 "id": "fd-quick-sort",
 "s": "fd",
 "area": "정렬",
 "title": "퀵 정렬과 선택 문제",
 "kw": [
  "퀵 정렬",
  "피벗",
  "호어 분할",
  "로무토 분할",
  "median-of-3",
  "3-way 분할",
  "quickselect",
  "median of medians"
 ],
 "cues": [
  [
   "피벗을 첫 원소로 하는 호어(Hoare) 계열 분할의 절차는?",
   "① 피벗 p = a[lo], i = lo+1, j = hi ② i는 오른쪽으로 가며 p 이상인 값에서, j는 왼쪽으로 가며 p 이하인 값에서 멈춘다 ③ i < j이면 a[i]와 a[j]를 교환하고 계속 ④ 교차(i ≥ j)하면 a[lo]와 a[j]를 교환해 피벗을 최종 위치 j에 놓는다. 이후 왼쪽·오른쪽 구간을 재귀 정렬한다."
  ],
  [
   "호어 분할과 로무토(Lomuto) 분할의 차이는?",
   "로무토는 피벗을 끝 원소로 두고 포인터 하나로 [lo..i) < p 불변식을 유지해 구현이 쉽지만 교환이 많고, 모든 키가 같으면 Θ(n²)이 된다. 호어는 양끝 두 포인터로 교환 수가 로무토의 약 1/3(평균 n/6 대 n/2)이고 같은 키에서 양쪽이 멈춰 교환하므로 균형 분할이 된다."
  ],
  [
   "퀵 정렬의 최선·평균·최악 복잡도와 최악이 되는 조건은?",
   "최선은 균등 분할로 T(n)=2T(n/2)+n → Θ(n log n), 평균 비교 수는 2(n+1)Hₙ − 4n ≈ 1.39 n log₂ n이다. 최악은 매번 한쪽이 비는 분할로 T(n)=T(n−1)+n → n(n−1)/2이며, 이미 정렬·역순 입력에서 첫/끝 원소를 피벗으로 쓰거나 로무토에 같은 키가 많을 때 생긴다."
  ],
  [
   "최악 O(n²)을 피하고 재귀 깊이를 O(log n)으로 제한하는 방법은?",
   "① 무작위 피벗(기대 Θ(n log n)) ② median-of-3·ninther 피벗 ③ 중복 키에는 3-way 분할 ④ 재귀 깊이가 2⌊log₂ n⌋을 넘으면 힙 정렬로 전환(Introsort) ⑤ 작은 쪽 구간만 재귀하고 큰 쪽은 반복문으로 처리하면 스택 깊이가 log₂ n 이하로 보장된다."
  ],
  [
   "quickselect의 원리와 평균·최악 복잡도는?",
   "분할 후 k번째 원소가 있는 한쪽 구간만 계속 탐색한다. 평균 T(n)=T(n/2)+n → Θ(n)(중앙값 기대 비교 약 3.39n), 최악은 퀵 정렬처럼 Θ(n²)이다. C++ std::nth_element, numpy.partition 등은 Introselect로 최악을 막는다."
  ],
  [
   "median of medians(BFPRT) 알고리즘이 최악 O(n)인 이유는?",
   "5개씩 묶어 각 중앙값을 구하고, 그 중앙값들의 중앙값을 재귀로 구해 피벗으로 쓴다. 피벗보다 작은(큰) 원소가 최소 3n/10 − 6개 보장되므로 T(n) ≤ T(n/5) + T(7n/10 + 6) + O(n)이고, 1/5 + 7/10 < 1이라 O(n)이다. 상수가 커서 실무에서는 Introselect의 대비책으로 쓴다."
  ]
 ],
 "notes": "## 1. 개념\n- 퀵 정렬(quicksort, 호어 1961)은 분할정복이지만 일은 분할에서 하고 결합은 없다. 작은 값 | 피벗 | 큰 값으로 나누면 피벗은 최종 위치에 고정된다.\n- 제자리·평균 Θ(n log n)·작은 상수(순차 접근, 교환 적음)로 내부 정렬 실측 최강자지만, 최악 Θ(n²)·불안정이 약점이다.\n\n## 2. 분할 방식 비교\n| 구분 | 호어(Hoare) | 로무토(Lomuto) | 3-way(다익스트라) |\n|---|---|---|---|\n| 포인터 | 양끝 i, j | 하나(i)와 스캔 j | lt, i, gt 세 개 |\n| 교환 수(평균) | 약 n/6 | 약 n/2 | 중복 많을수록 이득 |\n| 같은 키 전부 | 균형 분할 Θ(n log n) | 한쪽 쏠림 Θ(n²) | 한 번에 끝 Θ(n) |\n| 피벗 최종 위치 | 교재형은 마지막 교환으로 고정 | 항상 고정 | 같은 키 구간 전체 고정 |\n\n## 3. 단계별 분할 추적(피벗 50)\n입력 [50, 80, 30, 90, 10, 70, 20, 60, 40], 피벗 = 첫 원소 50.\n\n| 단계 | i 멈춤(≥50) | j 멈춤(≤50) | 동작 | 배열 상태 |\n|---|---|---|---|---|\n| 1 | a[1]=80 | a[8]=40 | 교환 | [50, 40, 30, 90, 10, 70, 20, 60, 80] |\n| 2 | a[3]=90 | a[6]=20 | 교환 | [50, 40, 30, 20, 10, 70, 90, 60, 80] |\n| 3 | a[5]=70 | a[4]=10 | 교차 → 피벗↔a[4] | [10, 40, 30, 20, 50, 70, 90, 60, 80] |\n\n→ 50이 인덱스 4에 확정, 왼쪽 [10, 40, 30, 20]·오른쪽 [70, 90, 60, 80]을 재귀 처리.\n\n~~~python\nimport random\n\ndef partition(a, lo, hi, trace=False):\n    # 교과서형 호어(Hoare) 계열 분할: 피벗 = 첫 원소, i는 →, j는 ←\n    p, i, j = a[lo], lo + 1, hi\n    if trace: print(f'피벗={p}  시작 {a[lo:hi + 1]}')\n    step = 0\n    while True:\n        while i <= hi and a[i] < p: i += 1     # 피벗 이상인 값에서 멈춤\n        while a[j] > p: j -= 1                 # 피벗 이하인 값에서 멈춤(a[lo]=p에서 반드시 멈춤)\n        if i >= j: break                       # 교차 → 탐색 종료\n        a[i], a[j] = a[j], a[i]; step += 1\n        if trace: print(f'  {step}단계: a[{i}]={a[j]} ↔ a[{j}]={a[i]} → {a[lo:hi + 1]}')\n        i += 1; j -= 1\n    a[lo], a[j] = a[j], a[lo]                  # 피벗을 j 자리(최종 위치)로\n    if trace: print(f'  교차(i={i}, j={j}) → 피벗 ↔ a[{j}] → {a[lo:hi + 1]}')\n    return j\n\ndef quick_sort(a, lo, hi, trace=False):\n    if lo < hi:\n        m = partition(a, lo, hi, trace)\n        quick_sort(a, lo, m - 1, trace); quick_sort(a, m + 1, hi, trace)\n\na = [50, 80, 30, 90, 10, 70, 20, 60, 40]\nquick_sort(a, 0, len(a) - 1, trace=True)\nprint(a)\n\nrandom.seed(0)\nfor _ in range(500):\n    xs = [random.randint(0, 9) for _ in range(random.randint(0, 30))]  # 중복 키 많이\n    ys = xs[:]; quick_sort(ys, 0, len(ys) - 1)\n    assert ys == sorted(xs)\nprint('무작위 500건(중복 키 포함) 검증 OK')\n# 출력:\n# 피벗=50  시작 [50, 80, 30, 90, 10, 70, 20, 60, 40]\n#   1단계: a[1]=80 ↔ a[8]=40 → [50, 40, 30, 90, 10, 70, 20, 60, 80]\n#   2단계: a[3]=90 ↔ a[6]=20 → [50, 40, 30, 20, 10, 70, 90, 60, 80]\n#   교차(i=5, j=4) → 피벗 ↔ a[4] → [10, 40, 30, 20, 50, 70, 90, 60, 80]\n# … (왼쪽 [10, 40, 30, 20]·오른쪽 [70, 90, 60, 80] 재귀 분할 11줄 생략)\n# [10, 20, 30, 40, 50, 60, 70, 80, 90]\n# 무작위 500건(중복 키 포함) 검증 OK\n~~~\n\n## 4. 복잡도와 피벗 전략\n- 평균: 원소 i, j(순위)가 비교될 확률 2/(j−i+1) → 기대 비교 ∑ 2/(j−i+1) = 2(n+1)Hₙ − 4n ≈ 1.39 n log₂ n.\n- 최악: 정렬된 입력 + 끝 원소 피벗 → n(n−1)/2. 무작위 피벗은 입력이 아니라 난수에 대한 기대값이라 적대적 입력에도 기대 Θ(n log n).\n- 스택: 작은 쪽만 재귀 → 깊이 ≤ log₂ n. 아래 실측의 정렬 입력 + 끝 피벗은 비교가 n²/2로 폭증해도 깊이는 1이다(시간과 스택은 별개).\n\n~~~python\nimport random\n\ncnt = 0\ndef lomuto(a, lo, hi):                 # 피벗 = a[hi], [lo..i) < 피벗 불변식\n    global cnt\n    p, i = a[hi], lo\n    for j in range(lo, hi):\n        cnt += 1\n        if a[j] < p:\n            a[i], a[j] = a[j], a[i]; i += 1\n    a[i], a[hi] = a[hi], a[i]\n    return i\n\ndef qsort(a, choose, depth):\n    # 작은 쪽만 재귀, 큰 쪽은 루프 → 재귀 깊이 ≤ log₂ n 보장\n    def rec(lo, hi, d):\n        depth[0] = max(depth[0], d)\n        while lo < hi:\n            k = choose(a, lo, hi); a[k], a[hi] = a[hi], a[k]\n            m = lomuto(a, lo, hi)\n            if m - lo < hi - m:\n                rec(lo, m - 1, d + 1); lo = m + 1\n            else:\n                rec(m + 1, hi, d + 1); hi = m - 1\n    rec(0, len(a) - 1, 0)\n\nlast = lambda a, lo, hi: hi\nrnd = lambda a, lo, hi: random.randint(lo, hi)\ndef med3(a, lo, hi):\n    mid = (lo + hi) // 2\n    return sorted([(a[lo], lo), (a[mid], mid), (a[hi], hi)])[1][1]\n\nrandom.seed(42)\nn = 2000\nfor inp, base in [('무작위', random.sample(range(n), n)), ('이미 정렬', list(range(n)))]:\n    for name, ch in [('끝 원소', last), ('무작위', rnd), ('median-of-3', med3)]:\n        a, cnt, depth = base[:], 0, [0]\n        qsort(a, ch, depth)\n        assert a == sorted(base)\n        print(f'{inp:5} / {name:11}: 비교 {cnt:8}, 재귀 깊이 {depth[0]}')\nH = sum(1 / k for k in range(1, n + 1))\nprint(f'참고: n²/2 = {n * n // 2}, 2(n+1)Hₙ − 4n ≈ {2 * (n + 1) * H - 4 * n:.0f}')\n# 출력:\n# 무작위   / 끝 원소       : 비교    24854, 재귀 깊이 7\n# 무작위   / 무작위        : 비교    24673, 재귀 깊이 7\n# 무작위   / median-of-3: 비교    20154, 재귀 깊이 7\n# 이미 정렬 / 끝 원소       : 비교  1999000, 재귀 깊이 1\n# 이미 정렬 / 무작위        : 비교    24374, 재귀 깊이 7\n# 이미 정렬 / median-of-3: 비교    17964, 재귀 깊이 10\n# 참고: n²/2 = 2000000, 2(n+1)Hₙ − 4n ≈ 24730\n~~~\n\n## 5. 선택 문제: quickselect와 median of medians\n- quickselect(호어): k가 있는 쪽만 따라감 → 평균 Θ(n), 최악 Θ(n²).\n- median of medians(Blum·Floyd·Pratt·Rivest·Tarjan 1973): 5개 묶음 중앙값들의 중앙값을 피벗으로 → 버리는 원소 ≥ 3n/10 − 6 → T(n) ≤ T(n/5) + T(7n/10+6) + O(n) = O(n).\n\n~~~python\nimport random\nrandom.seed(9)\n\ndef three_way(a, lo, hi):              # 네덜란드 국기 문제: < p | == p | > p\n    p, lt, i, gt = a[lo], lo, lo, hi\n    while i <= gt:\n        if a[i] < p:   a[lt], a[i] = a[i], a[lt]; lt += 1; i += 1\n        elif a[i] > p: a[i], a[gt] = a[gt], a[i]; gt -= 1\n        else:          i += 1\n    return lt, gt                      # a[lt..gt] 전부 피벗과 같음 → 다시 안 봄\n\ndef quickselect(a, k):                 # k번째(0부터) 작은 값, 평균 O(n)\n    a, lo, hi = a[:], 0, len(a) - 1\n    while True:\n        r = random.randint(lo, hi); a[lo], a[r] = a[r], a[lo]\n        lt, gt = three_way(a, lo, hi)\n        if k < lt: hi = lt - 1\n        elif k > gt: lo = gt + 1\n        else: return a[k]\n\ndef mom_select(a, k):                  # median of medians: 최악 O(n)\n    if len(a) <= 5:\n        return sorted(a)[k]\n    meds = [sorted(a[i:i + 5])[len(a[i:i + 5]) // 2] for i in range(0, len(a), 5)]\n    p = mom_select(meds, len(meds) // 2)      # 중앙값들의 중앙값 → 좋은 피벗 보장\n    L = [x for x in a if x < p]; E = [x for x in a if x == p]; G = [x for x in a if x > p]\n    if k < len(L): return mom_select(L, k)\n    if k < len(L) + len(E): return p\n    return mom_select(G, k - len(L) - len(E))\n\na = [5, 3, 5, 1, 5, 9, 2, 5, 8]\nlt, gt = three_way(a, 0, len(a) - 1)\nprint(a, (lt, gt))                     # → [3, 1, 2, 5, 5, 5, 5, 8, 9] (3, 6)\n\nfor _ in range(300):\n    xs = [random.randint(0, 50) for _ in range(random.randint(1, 200))]\n    k = random.randrange(len(xs))\n    assert quickselect(xs, k) == mom_select(xs, k) == sorted(xs)[k]\nprint('quickselect = median of medians = sorted()[k], 300건 OK')\n# → quickselect = median of medians = sorted()[k], 300건 OK\n~~~\n\n## 6. 실무 연결·최신 동향\n- 표준 라이브러리는 순수 퀵 정렬 대신 Introsort(C++ std::sort)·pdqsort 계열·Dual-Pivot Quicksort(자바 원시형) 같은 하이브리드를 쓴다(실무 정렬 노트 참조). PostgreSQL 메모리 내 정렬도 개량 퀵 정렬이다.\n- 고정 피벗 퀵 정렬은 공격자가 최악 입력을 만들 수 있다(McIlroy, \"A Killer Adversary for Quicksort\", 1999) → 무작위화·Introsort 전환이 복잡도 공격(DoS) 방어책.\n- 선택 문제는 p50/p99 지연 시간 백분위, 중앙값 기반 이상치 탐지에 쓰인다. C++ std::nth_element, numpy.partition은 정렬 없이 평균 O(n)으로 k번째를 찾는다.\n\n> 기술사 포인트: \"피벗 50 분할 과정\" 문제는 i·j 멈춤 조건과 각 단계 배열 상태를 표로 쓰고, 교차 시 피벗 교환으로 최종 위치가 확정됨을 명시하라. 이어서 최악 조건(정렬 입력·고정 피벗)과 회피책(무작위·median-of-3·3-way·Introsort·작은 쪽 먼저)을 표로 정리하면 만점 구조가 된다.",
 "sum": "퀵 정렬은 피벗으로 분할해 피벗을 최종 위치에 고정하는 제자리 분할정복 정렬로 평균 2(n+1)Hₙ−4n ≈ 1.39n log₂ n 비교, 최악 n(n−1)/2이다. 무작위·median-of-3 피벗, 3-way 분할, 작은 쪽 먼저 재귀(깊이 ≤ log₂ n), Introsort 전환으로 최악을 막는다. 같은 분할로 k번째 원소를 찾는 quickselect는 평균 Θ(n), median of medians는 최악 O(n)이다.",
 "essay": {
  "q": "퀵 정렬에 대하여 가. 피벗이 50일 때 [50, 80, 30, 90, 10, 70, 20, 60, 40]의 분할 과정을 단계적으로 설명 나. 최선·평균·최악 복잡도 분석과 최악을 회피하는 기법 다. 분할을 응용한 선택 알고리즘(quickselect, median of medians)과 복잡도",
  "intro": "퀵 정렬은 분할 단계에서 피벗을 최종 위치에 고정하는 제자리 분할정복 정렬로, 평균 성능이 가장 좋지만 피벗 선택에 따라 최악 Θ(n²)이 된다.",
  "body": [
   "호어 계열 분할 절차(i는 ≥p, j는 ≤p에서 멈춤, 교환, 교차 시 피벗 교환)와 피벗 50 단계별 배열 상태 표 → 50이 인덱스 4에 확정",
   "최선 T(n)=2T(n/2)+n, 평균 2(n+1)Hₙ−4n ≈ 1.39n log₂ n 유도, 최악 T(n)=T(n−1)+n=n(n−1)/2 조건(정렬 입력·고정 피벗·로무토 중복 키)",
   "회피 기법: 무작위 피벗, median-of-3, 3-way 분할, 작은 쪽 먼저 재귀(스택 ≤ log₂ n), Introsort(깊이 초과 시 힙 정렬), 호어·로무토 비교표",
   "quickselect 평균 Θ(n)·최악 Θ(n²), median of medians T(n) ≤ T(n/5)+T(7n/10+6)+O(n) = O(n), std::nth_element·백분위 계산"
  ],
  "concl": "퀵 정렬의 실무 가치는 평균 성능에 있으므로 최악 보장 장치(무작위화·Introsort)와 함께 써야 하며, 적대적 입력이 가능한 서비스에서는 이것이 보안 요구사항이기도 하다.",
  "kw": [
   "피벗",
   "분할",
   "호어",
   "로무토",
   "1.39n log n",
   "n(n−1)/2",
   "median-of-3",
   "3-way",
   "median of medians"
  ]
 },
 "rel": [
  "dt-randomized",
  "fd-hybrid-sort",
  "dt-divide"
 ]
},
{
 "id": "fd-heap-sort",
 "s": "fd",
 "area": "정렬",
 "title": "힙 정렬과 우선순위 큐 활용",
 "kw": [
  "이진 힙",
  "sift-down",
  "상향식 힙 구축",
  "힙 정렬",
  "불안정",
  "top-k",
  "k-way 합병",
  "d-ary 힙"
 ],
 "cues": [
  [
   "배열로 표현한 이진 힙에서 부모·자식 인덱스 관계와 힙 성질은?",
   "0부터 시작하면 노드 i의 자식은 2i+1, 2i+2, 부모는 (i−1)//2이다(1부터 시작하면 2i, 2i+1, i//2). 최대 힙은 모든 노드가 자식 이상인 완전 이진 트리이며, 배열에 빈칸 없이 저장되어 포인터가 필요 없다."
  ],
  [
   "상향식(Floyd) 힙 구축이 O(n)인 이유는?",
   "마지막 내부 노드 n/2−1부터 루트까지 sift-down한다. 높이 h인 노드는 최대 ⌈n/2^(h+1)⌉개이고 각각 O(h) 비용이므로 총 ∑ h·n/2^(h+1) = n·∑ h/2^(h+1) = O(n)(정확히 비교 2n 이하)이다. 대부분의 노드가 잎 근처라 짧게 내려가기 때문이다. 하나씩 삽입하면 O(n log n)이다."
  ],
  [
   "힙 정렬의 절차와 복잡도·제자리·안정성은?",
   "① 상향식으로 최대 힙 구축 O(n) ② 루트(최댓값)를 끝 원소와 교환하고 힙 크기를 1 줄인 뒤 sift-down, n−1회 반복 O(n log n). 최선·평균·최악 모두 Θ(n log n), 보조 공간 O(1)인 제자리 정렬이지만, 먼 거리 교환 때문에 불안정하다."
  ],
  [
   "힙 정렬이 퀵 정렬보다 실측에서 느린 이유는?",
   "① sift-down이 i에서 2i+1로 점프해 큰 배열에서 캐시 미스가 많고 ② 루트에 끝 원소(작은 값)를 올려 다시 바닥까지 내리므로 비교가 약 2n log₂ n으로 퀵 정렬(약 1.39n log₂ n)보다 많으며 ③ 분기 예측이 어렵다. 그래서 단독보다 Introsort의 최악 대비책으로 쓰인다."
  ],
  [
   "크기 k 힙으로 top-k를 구하는 방법과 복잡도는?",
   "최소 힙에 k개를 유지하며 새 값이 힙의 최솟값보다 크면 교체한다(heapreplace). 시간 O(n log k), 메모리 O(k)이므로 전체 정렬 O(n log n)·O(n)보다 유리하고 스트림에도 적용된다. 파이썬 heapq.nlargest, DB의 ORDER BY … LIMIT k가 같은 원리다."
  ],
  [
   "d-ary 힙의 장단점과 쓰임은?",
   "높이가 log_d n으로 낮아 삽입·키 감소가 O(log_d n)으로 빨라지지만, 삭제는 자식 d개 중 최솟값을 찾느라 O(d log_d n)이다. 자식들이 연속 메모리에 있어 캐시에 유리하다(4-ary가 흔함). 키 감소가 많은 다익스트라(E ≫ V)에서 d ≈ E/V가 유리하다."
  ]
 ],
 "notes": "## 1. 개념\n- 힙 정렬(heapsort, 윌리엄스 1964·플로이드 1964 상향식 구축)은 최대 힙에서 최댓값을 반복 추출해 배열 뒤부터 채우는 선택 정렬의 개량판이다. \"최솟값 찾기 O(n)\"을 힙으로 O(log n)에 해결한다.\n- 최악 Θ(n log n) + 제자리 O(1)을 동시에 보장하는 비교 정렬(합병은 O(n) 공간, 퀵은 최악 n²). 대가는 불안정·캐시 비친화.\n- 자료구조로서의 힙 구조 설명은 자료구조 노트에 있으므로 여기서는 구축·정렬 분석과 활용에 집중한다.\n\n## 2. 핵심 연산과 상향식 구축 O(n) 증명\n- sift-down(i): 자식 중 큰 쪽과 비교해 작으면 교환하며 내려감, O(높이). sift-up은 부모와 비교하며 올라감.\n- 상향식 구축: i = n/2−1 … 0 순서로 sift-down. 높이 h 노드 수 ≤ ⌈n/2^(h+1)⌉ → 총 비용 ≤ ∑ₕ h·n/2^(h+1) = n·(1/4 + 2/8 + 3/16 + …) = n. 비교로는 노드당 최대 2번 → 2n 이하.\n- 하나씩 삽입(sift-up) 구축은 깊은 층에 노드가 몰려 있어 최악 Θ(n log n).\n\n~~~python\nimport math\n\nclass Cnt:                              # 비교 횟수를 세는 래퍼\n    c = 0\n    def __init__(s, v): s.v = v\n    def __lt__(s, o): Cnt.c += 1; return s.v < o.v\n\ndef build_by_insert(xs):                # 하나씩 삽입(sift-up): O(n log n)\n    h = []\n    for x in xs:\n        h.append(x); i = len(h) - 1\n        while i and h[i] < h[(i - 1) // 2]:\n            h[i], h[(i - 1) // 2] = h[(i - 1) // 2], h[i]; i = (i - 1) // 2\n    return h\n\ndef build_bottom_up(h):                 # 플로이드 상향식(sift-down): O(n)\n    n = len(h)\n    for i in range(n // 2 - 1, -1, -1):\n        while (c := 2 * i + 1) < n:\n            if c + 1 < n and h[c + 1] < h[c]: c += 1\n            if not h[c] < h[i]: break\n            h[i], h[c] = h[c], h[i]; i = c\n    return h\n\nn = 2 ** 16 - 1\nfor name, f in [('삽입 반복', build_by_insert), ('상향식', build_bottom_up)]:\n    Cnt.c = 0\n    f([Cnt(v) for v in range(n, 0, -1)])   # 최소 힙에 내림차순 입력 = 삽입의 최악\n    print(f'{name}: 비교 {Cnt.c:7}  ({Cnt.c / n:.2f}n, log₂n = {math.log2(n):.1f})')\n# → 삽입 반복: 비교  917506  (14.00n, log₂n = 16.0)\n# → 상향식: 비교  131038  (2.00n, log₂n = 16.0)\n~~~\n\n## 3. 힙 정렬 단계 추적과 분석\n- 추출 단계: a[0] ↔ a[end], 힙 크기 end로 줄이고 sift-down(0). n−1회 × O(log n).\n- 비교 수 약 2n log₂ n(자식 둘 비교 × 높이). 상향식 힙 정렬(Wegener 변형)은 먼저 큰 자식 경로를 잎까지 따라간 뒤 올라오며 자리를 찾아 약 n log₂ n + O(n)으로 줄인다. 리눅스 커널 lib/sort.c가 이 방식으로, 평균 n·log₂ n + 0.37n + o(n) 비교라고 주석에 적고 있다.\n\n~~~python\nimport math, random\n\ndef sift_down(a, i, n, cnt):\n    while True:\n        l, r, big = 2 * i + 1, 2 * i + 2, i\n        if l < n:\n            cnt[0] += 1\n            if a[l] > a[big]: big = l\n        if r < n:\n            cnt[0] += 1\n            if a[r] > a[big]: big = r\n        if big == i: return\n        a[i], a[big] = a[big], a[i]; i = big\n\ndef heap_sort(a, trace=False):\n    a, n, cnt = a[:], len(a), [0]\n    for i in range(n // 2 - 1, -1, -1):       # 상향식 힙 구축: 마지막 내부 노드부터\n        sift_down(a, i, n, cnt)\n        if trace: print(f'build i={i}: {a}')\n    build = cnt[0]\n    for end in range(n - 1, 0, -1):           # 최댓값(루트)을 뒤로 보내고 힙 크기 1 감소\n        a[0], a[end] = a[end], a[0]\n        sift_down(a, 0, end, cnt)\n        if trace: print(f'추출 → 힙 {a[:end]} | 정렬됨 {a[end:]}')\n    return a, build, cnt[0] - build\n\nheap_sort([4, 10, 3, 5, 1, 8], trace=True)\n\nrandom.seed(2)\nfor n in (1_000, 10_000, 100_000):\n    xs = [random.random() for _ in range(n)]\n    out, b, s = heap_sort(xs)\n    assert out == sorted(xs)\n    print(f'n={n:6}: 구축 비교 {b:7} ({b / n:.2f}n), 정렬 단계 비교 {s:8} ({s / (n * math.log2(n)):.2f}·n log₂n)')\n# 출력:\n# build i=2: [4, 10, 8, 5, 1, 3]\n# build i=1: [4, 10, 8, 5, 1, 3]\n# build i=0: [10, 5, 8, 4, 1, 3]\n# 추출 → 힙 [8, 5, 3, 4, 1] | 정렬됨 [10]\n# 추출 → 힙 [5, 4, 3, 1] | 정렬됨 [8, 10]\n# 추출 → 힙 [4, 1, 3] | 정렬됨 [5, 8, 10]\n# 추출 → 힙 [3, 1] | 정렬됨 [4, 5, 8, 10]\n# 추출 → 힙 [1] | 정렬됨 [3, 4, 5, 8, 10]\n# n=  1000: 구축 비교    1861 (1.86n), 정렬 단계 비교    14965 (1.50·n log₂n)\n# n= 10000: 구축 비교   18781 (1.88n), 정렬 단계 비교   216615 (1.63·n log₂n)\n# n=100000: 구축 비교  188058 (1.88n), 정렬 단계 비교  2831122 (1.70·n log₂n)\n~~~\n\n| 항목 | 힙 정렬 | 퀵 정렬 | 합병 정렬 |\n|---|---|---|---|\n| 최악 시간 | Θ(n log n) | Θ(n²) | Θ(n log n) |\n| 평균 비교 | 약 2n log₂ n | 약 1.39n log₂ n | 약 n log₂ n |\n| 보조 공간 | O(1) | O(log n) 스택 | O(n) |\n| 안정성 | ✗ | ✗ | ✓ |\n| 캐시 지역성 | 나쁨(2i 점프) | 좋음(순차 스캔) | 좋음(순차) |\n| 주 용도 | 최악 보장·메모리 제약 | 범용 내부 정렬 | 안정 정렬·외부 정렬 |\n\n## 4. 우선순위 큐 활용: top-k·k-way 합병·불안정성\n- top-k: 크기 k 최소 힙 → O(n log k)·O(k) 메모리. k-way 합병: 각 리스트 머리 k개를 힙에 → O(N log k).\n- 파이썬 heapq는 최소 힙만 제공(heappush·heappop·heapreplace·heappushpop·nlargest·nsmallest·merge). 최대 힙은 부호 반전이나 (우선순위, 순번, 값) 튜플로 쓰며, 순번을 넣으면 같은 우선순위의 FIFO 안정성도 얻는다.\n- d-ary 힙: 높이 log_d n, 삽입 O(log_d n), 삭제 O(d log_d n). 4-ary 힙은 자식들이 한 캐시 라인 근처에 있어 이진 힙보다 실측이 빠른 경우가 많다.\n\n~~~python\nimport heapq, random\nrandom.seed(4)\n\ndef top_k(stream, k):                  # 크기 k 최소 힙: O(n log k) 시간, O(k) 메모리\n    h = []\n    for x in stream:\n        if len(h) < k: heapq.heappush(h, x)\n        elif x > h[0]: heapq.heapreplace(h, x)   # 힙의 최솟값(현재 k등)보다 크면 교체\n    return sorted(h, reverse=True)\n\nlat = [random.expovariate(1 / 20) for _ in range(100_000)]   # 지연 시간(ms) 가상 데이터\nassert top_k(lat, 5) == sorted(lat, reverse=True)[:5] == heapq.nlargest(5, lat)\nprint([round(x, 1) for x in top_k(lat, 5)])   # → [330.9, 232.5, 226.4, 205.3, 203.9]\n\nlogs = [sorted(random.sample(range(100), 5)) for _ in range(3)]   # k-way 합병 O(N log k)\nprint(logs, '→', list(heapq.merge(*logs))[:8], '...')\n# → [[1, 23, 31, 34, 44], [14, 15, 38, 48, 58], [15, 31, 41, 56, 59]] → [1, 14, 15, 15, 23, 31, 31, 34] ...\n\nrecs = [(3, 'a'), (1, 'b'), (3, 'c'), (2, 'd'), (3, 'e')]\ndef heap_sort_key(a):                  # 키(첫 원소)만 비교하는 힙 정렬\n    a, n = a[:], len(a)\n    def sift(i, n):\n        while (c := 2 * i + 1) < n:\n            if c + 1 < n and a[c + 1][0] > a[c][0]: c += 1\n            if a[c][0] <= a[i][0]: return\n            a[i], a[c] = a[c], a[i]; i = c\n    for i in range(n // 2 - 1, -1, -1): sift(i, n)\n    for e in range(n - 1, 0, -1): a[0], a[e] = a[e], a[0]; sift(0, e)\n    return a\nprint(heap_sort_key(recs))             # → [(1, 'b'), (2, 'd'), (3, 'c'), (3, 'e'), (3, 'a')]  키 3의 a·c·e 순서 깨짐\nprint(sorted(recs, key=lambda r: r[0]))  # → [(1, 'b'), (2, 'd'), (3, 'a'), (3, 'c'), (3, 'e')]  안정(Timsort)\n~~~\n\n## 5. 실무 연결·최신 동향\n- 리눅스 커널 sort()는 힙 정렬이다: 재귀·추가 메모리 없이 최악 Θ(n log n)을 보장해야 하는 커널 환경에 맞고, 안정성이 필요하면 list_sort(합병)를 쓴다.\n- Introsort는 퀵 정렬 재귀가 깊어지면 힙 정렬로 넘어가 최악을 막는다(실무 정렬 노트).\n- PostgreSQL은 ORDER BY … LIMIT k에서 EXPLAIN에 \"top-N heapsort\"를 표시한다 — 크기 k 힙 top-k 그대로다.\n- 우선순위 큐 자체는 다익스트라·A*, 타이머 휠 대안(Go 런타임 타이머 힙), 작업 스케줄러 대기열(쿠버네티스 스케줄러의 우선순위 기반 activeQ), 모니터링의 상위 k 집계에 쓰인다.\n\n> 기술사 포인트: 상향식 구축 O(n) 증명(∑ h/2^(h+1) 수렴)을 식으로 쓰는 것이 차별점이다. 힙·퀵·합병 비교표에서 \"최악 보장 + 제자리\" vs \"캐시 지역성 약점\"을 대비하고, Introsort·커널 sort·DB top-N 사례로 실무 위치를 정리하라.",
 "sum": "힙 정렬은 상향식 힙 구축 O(n)(∑ h·n/2^(h+1) = O(n), 비교 2n 이하) 후 최댓값을 n−1번 추출해 최악에도 Θ(n log n)·O(1) 공간을 보장하지만, 불안정하고 캐시 지역성이 나빠 퀵 정렬보다 실측이 느리다. 우선순위 큐로서 top-k O(n log k), k-way 합병 O(N log k)에 쓰이며, Introsort의 최악 대비책·리눅스 커널 sort()·DB top-N 정렬에서 실무로 쓰인다.",
 "essay": {
  "q": "힙 정렬에 대하여 가. 이진 힙의 배열 표현과 상향식 힙 구축이 O(n)임을 증명 나. 힙 정렬 과정과 복잡도·안정성, 퀵·합병 정렬과의 비교 다. 우선순위 큐를 활용한 top-k 문제와 k-way 합병, 실무 적용 사례",
  "intro": "힙 정렬은 최악 Θ(n log n)과 제자리 정렬을 동시에 보장하는 유일한 고전 비교 정렬로, 우선순위 큐 연산을 정렬에 적용한 것이다.",
  "body": [
   "완전 이진 트리 배열 표현(자식 2i+1·2i+2, 부모 (i−1)//2), sift-down·sift-up 연산",
   "상향식 구축 O(n) 증명: 높이 h 노드 ≤ n/2^(h+1), ∑ h·n/2^(h+1) = O(n), 삽입 반복 Θ(n log n)과 비교 실측",
   "추출 단계 n−1회 × O(log n) → Θ(n log n), 비교 약 2n log₂ n, 불안정·캐시 약점, 힙·퀵·합병 비교표",
   "top-k O(n log k)·O(k), k-way 합병 O(N log k), heapq, d-ary 힙, Introsort·리눅스 커널 sort·PostgreSQL top-N heapsort"
  ],
  "concl": "힙 정렬은 평균 성능보다 \"최악 보장과 메모리 상한\"이 중요한 곳의 정렬이며, 힙 자체는 top-k·스케줄링·최단경로의 핵심 부품으로 더 널리 쓰인다.",
  "kw": [
   "완전 이진 트리",
   "sift-down",
   "상향식 구축",
   "O(n)",
   "Θ(n log n)",
   "제자리",
   "불안정",
   "top-k",
   "k-way 합병"
  ]
 },
 "rel": [
  "fd-hybrid-sort",
  "ap-sssp",
  "fd-streaming"
 ]
},
{
 "id": "fd-linear-sort",
 "s": "fd",
 "area": "정렬",
 "title": "비교하지 않는 정렬: 계수·기수·버킷",
 "kw": [
  "계수 정렬",
  "기수 정렬",
  "LSD",
  "MSD",
  "버킷 정렬",
  "안정성",
  "균등 분포",
  "O(d(n+b))"
 ],
 "cues": [
  [
   "계수 정렬(counting sort)의 3단계와 복잡도, 안정성을 보장하는 방법은?",
   "① 키별 빈도 C[v] 세기 ② 누적합으로 C[v] = v 이하 원소 수 ③ 입력을 뒤에서부터 훑으며 C[key]−1 자리에 놓는다. 시간·공간 O(n + k)(k = 키 범위)이며, 뒤에서부터 배치하기 때문에 같은 키의 입력 순서가 유지되는 안정 정렬이다."
  ],
  [
   "LSD 기수 정렬이 올바르게 동작하는 조건과 복잡도는?",
   "낮은 자리부터 각 자리를 안정 정렬(보통 계수 정렬)로 정렬해야 한다. 귀납법: i번째 자리 정렬 후 하위 i자리 기준 정렬이 유지되는 것은 같은 자릿값끼리 이전 순서를 보존하는 안정성 덕분이다. 자릿수 d, 기수 b이면 O(d(n + b))이다."
  ],
  [
   "w비트 정수를 기수 정렬할 때 기수(자리당 비트 수 r)를 어떻게 고르는가?",
   "패스 수 d = ⌈w/r⌉, 패스당 비용 n + 2^r이므로 총 Θ((w/r)(n + 2^r))이다. r ≈ log₂ n일 때 최소가 되어 Θ(wn/log n)이다. r이 너무 작으면 패스가 많고, 너무 크면 2^r 크기 카운트 배열이 캐시를 넘친다(실무는 8~11비트가 흔함)."
  ],
  [
   "MSD 기수 정렬과 LSD의 차이, 문자열 정렬에서의 장점은?",
   "MSD는 최상위 자리부터 버킷으로 나눠 각 버킷을 재귀 정렬한다. 가변 길이 문자열을 사전식으로 정렬할 수 있고, 구별에 필요한 접두부만 보면 되어 실제 조사 문자 수가 전체 길이보다 적다. 대신 작은 버킷이 많아지면 오버헤드가 커서 작은 버킷은 삽입 정렬로 바꾼다."
  ],
  [
   "버킷 정렬이 평균 O(n)이 되는 조건과 최악은?",
   "입력이 [0, 1)에 균등 분포하면 n개 버킷 각각의 크기 nᵢ에 대해 E[nᵢ²] = 2 − 1/n이므로 버킷 내 삽입 정렬 총비용 ∑ E[nᵢ²] = O(n)이다. 분포가 치우쳐 한 버킷에 몰리면 내부 정렬 비용이 되어 최악 Θ(n²)(내부가 합병 정렬이면 Θ(n log n))이다."
  ],
  [
   "비교 정렬 하한 Ω(n log n)을 이 정렬들이 깨는 이유와 대가는?",
   "하한은 \"두 키 비교(결과 1비트)만으로 n!가지 순열을 구분\"하는 결정 트리 모델에서 성립한다. 계수·기수 정렬은 키 값을 배열 주소로 쓰는 연산으로 한 번에 log₂ k비트 정보를 얻어 모델 밖에 있다. 대가는 키 범위·자릿수 가정, O(n + k) 추가 메모리, 정수·문자열 같은 키 구조 필요성이다."
  ]
 ],
 "notes": "## 1. 개념: 왜 비교 없이 선형 시간이 가능한가\n- 비교 정렬 하한 Ω(n log n)은 결정 트리 모델(연산은 키 비교뿐, 결과 1비트)에서 n!개 잎 → 높이 ≥ log₂ n! ≈ n log₂ n − 1.44n으로 나온다.\n- 계수·기수·버킷 정렬은 키를 배열 인덱스(주소)로 쓰는 RAM 모델 연산을 써서 결정 트리 모델 밖에 있다. 한 번의 인덱싱이 log₂ k비트 정보를 준다.\n- 대가: ① 키 범위 k·자릿수 d·분포에 대한 가정 ② 키가 정수·고정 길이 문자열처럼 \"자리\"로 쪼개져야 함 ③ O(n + k) 추가 메모리.\n\n## 2. 계수 정렬(counting sort)\n- ① 빈도 ② 누적합(C[v] = v 이하 개수 = v의 마지막 자리 + 1) ③ 뒤에서부터 배치(안정). 시간·공간 Θ(n + k). k = O(n)일 때만 선형이 의미 있다(32비트 키 전체 범위면 k = 2³²로 불가).\n\n~~~python\ndef counting_sort(a, k, key=lambda x: x, trace=False):\n    C = [0] * (k + 1)\n    for x in a: C[key(x)] += 1                    # ① 빈도\n    if trace: print('빈도 C   :', C)\n    for v in range(1, k + 1): C[v] += C[v - 1]    # ② 누적합: C[v] = v 이하 개수\n    if trace: print('누적 C   :', C)\n    out = [None] * len(a)\n    for x in reversed(a):                         # ③ 뒤에서부터 → 안정\n        C[key(x)] -= 1; out[C[key(x)]] = x\n    return out\n\na = [2, 5, 3, 0, 2, 3, 0, 3]\nprint('결과     :', counting_sort(a, 5, trace=True))\nrecs = [(3, 'a'), (1, 'b'), (3, 'c'), (0, 'd'), (1, 'e')]\nprint(counting_sort(recs, 3, key=lambda r: r[0]))  # 같은 키의 입력 순서 유지\n# 출력:\n# 빈도 C   : [2, 0, 2, 3, 0, 1]\n# 누적 C   : [2, 2, 4, 7, 7, 8]\n# 결과     : [0, 0, 2, 2, 3, 3, 3, 5]\n# [(0, 'd'), (1, 'b'), (1, 'e'), (3, 'a'), (3, 'c')]\n~~~\n\n## 3. 기수 정렬(radix sort): LSD·MSD\n- LSD(최하위 자리부터): 각 패스가 안정 정렬이어야 정확(귀납 증명). Θ(d(n + b)). w비트 키, 자리당 r비트 → Θ((w/r)(n + 2^r)), r ≈ log₂ n에서 최소.\n- MSD(최상위 자리부터): 버킷별 재귀, 가변 길이 문자열 사전식 정렬에 적합, 구별에 필요한 접두부만 조사. 제자리 변형으로 American flag sort가 있다.\n\n~~~python\nimport random\n\ndef lsd_radix(a, base=10, trace=False):\n    d, m = 0, max(a)\n    while base ** d <= m: d += 1                  # 자릿수 d\n    for p in range(d):                            # 낮은 자리부터, 각 패스는 안정 분배\n        buckets = [[] for _ in range(base)]\n        for x in a: buckets[x // base ** p % base].append(x)\n        a = [x for b in buckets for x in b]\n        if trace: print(f'{p + 1}번째 자리 후: {a}')\n    return a\n\nlsd_radix([170, 45, 75, 90, 802, 24, 2, 66], trace=True)\n\ndef msd_strings(a, i=0):                          # MSD: 앞 글자부터 재귀(사전식)\n    if len(a) <= 1: return a\n    done = [s for s in a if len(s) == i]          # 이미 끝난(짧은) 문자열이 먼저\n    groups = {}\n    for s in a:\n        if len(s) > i: groups.setdefault(s[i], []).append(s)\n    return done + [t for c in sorted(groups) for t in msd_strings(groups[c], i + 1)]\n\nwords = ['she', 'sells', 'sea', 'shells', 'by', 'the', 'sea', 'shore']\nprint(msd_strings(words))\n\nrandom.seed(8)\nxs = [random.getrandbits(32) for _ in range(20000)]\nfor b in (2, 16, 256, 65536):\n    d = (32 + b.bit_length() - 2) // (b.bit_length() - 1)   # 32비트를 log₂b 비트씩\n    assert lsd_radix(xs, b) == sorted(xs)\n    print(f'기수 b={b:5}: 패스 d={d:2}, 작업량 d(n+b) = {d * (len(xs) + b):7}')\n# 출력:\n# 1번째 자리 후: [170, 90, 802, 2, 24, 45, 75, 66]\n# 2번째 자리 후: [802, 2, 24, 45, 66, 170, 75, 90]\n# 3번째 자리 후: [2, 24, 45, 66, 75, 90, 170, 802]\n# ['by', 'sea', 'sea', 'sells', 'she', 'shells', 'shore', 'the']\n# 기수 b=    2: 패스 d=32, 작업량 d(n+b) =  640064\n# 기수 b=   16: 패스 d= 8, 작업량 d(n+b) =  160128\n# 기수 b=  256: 패스 d= 4, 작업량 d(n+b) =   81024\n# 기수 b=65536: 패스 d= 2, 작업량 d(n+b) =  171072\n~~~\n\n## 4. 버킷 정렬(bucket sort)\n- [0, 1) 실수 n개를 n개 버킷(⌊n·x⌋)에 분배 → 버킷별 삽입 정렬 → 이어 붙이기.\n- 균등 분포면 nᵢ ~ 이항(n, 1/n), E[nᵢ²] = 2 − 1/n → 기대 총비용 Θ(n). 분포가 치우치면 한 버킷에 몰려 최악 Θ(n²). 표본으로 분위수 경계를 잡으면(샘플 정렬) 치우침을 완화한다.\n\n~~~python\nimport random\nrandom.seed(6)\n\ndef bucket_sort(a):                       # [0,1) 실수, 버킷 n개 + 버킷 안은 삽입 정렬\n    n = len(a); B = [[] for _ in range(n)]\n    for x in a: B[int(x * n)].append(x)\n    work = sum(len(b) ** 2 for b in B)    # 삽입 정렬 비용 ∝ ∑ nᵢ²\n    out = []\n    for b in B: out += sorted(b)\n    return out, work, max(map(len, B))\n\nn = 10_000\nfor name, xs in [('균등 분포', [random.random() for _ in range(n)]),\n                 ('치우친 분포(x⁸)', [random.random() ** 8 for _ in range(n)])]:\n    out, work, mx = bucket_sort(xs)\n    assert out == sorted(xs)\n    print(f'{name:10}: ∑nᵢ² = {work:8} ({work / n:.2f}n), 최대 버킷 {mx}')\n# → 균등 분포     : ∑nᵢ² =    19940 (1.99n), 최대 버킷 8         (이론 2n − 1)\n# → 치우친 분포(x⁸): ∑nᵢ² = 10072240 (1007.22n), 최대 버킷 3141\n~~~\n\n## 5. 비교표\n| 알고리즘 | 시간 | 추가 공간 | 안정 | 전제 조건 |\n|---|---|---|---|---|\n| 계수 정렬 | Θ(n + k) | Θ(n + k) | ✓ | 정수 키, 범위 k = O(n) |\n| LSD 기수 | Θ(d(n + b)) | Θ(n + b) | ✓ | 고정 길이 키, 안정 하위 정렬 |\n| MSD 기수 | 조사 문자 수 + 버킷 비용 | 재귀 스택 + 버킷 | ✓(분배 방식) | 사전식 키(가변 문자열) |\n| 버킷 정렬 | 기대 Θ(n), 최악 Θ(n²) | Θ(n) | ✓(내부가 안정이면) | 균등(알려진) 분포 |\n| 비교 정렬 | Ω(n log n) | 알고리즘별 | 알고리즘별 | 비교 가능하면 무엇이든 |\n\n## 6. 실무 연결·최신 동향\n- GPU 정렬: 대량 정수·부동소수 키는 병렬 기수 정렬(패스마다 히스토그램 + prefix sum)이 표준적 선택이다(병렬 알고리즘 노트의 스캔과 연결).\n- 데이터베이스·검색 엔진은 키를 바이트열로 정규화해 memcmp 순서가 곧 정렬 순서가 되게 만든 뒤 기수·비교 하이브리드를 쓴다. 부동소수는 부호 비트 처리 후 비트열로 기수 정렬할 수 있다.\n- 접미사 배열 구축의 접두사 배가(prefix doubling)는 순위 쌍을 기수 정렬해 O(n log n)에 만든다(문자열 색인 노트).\n- 분산 정렬(TeraSort류)은 표본으로 구간 경계를 정해 각 노드로 보내는 \"클러스터 규모 버킷 정렬\"이다. 경계가 치우치면 특정 노드에 몰리는 데이터 스큐가 바로 버킷 정렬의 최악이다.\n- 메모리 비용 주의: 계수 정렬은 k가 크면 불가, 기수 정렬도 카운트 배열이 L1/L2 캐시를 넘으면 느려진다.\n\n> 기술사 포인트: \"결정 트리 하한은 비교 모델의 하한이며, 키를 주소로 쓰는 연산은 모델 밖이라 깰 수 있다\"를 먼저 밝히고, 계수(누적합·역순 배치 = 안정) → LSD(안정성 귀납 증명, Θ((w/r)(n+2^r)), r ≈ log₂ n) → 버킷(E[nᵢ²] = 2 − 1/n)의 순서로 전제 조건과 대가를 표로 정리하라.",
 "sum": "계수·기수·버킷 정렬은 키를 배열 주소로 쓰는 연산으로 비교 결정 트리 하한 Ω(n log n) 밖에서 동작한다. 계수 정렬은 Θ(n+k) 안정 정렬, LSD 기수 정렬은 안정 하위 정렬로 Θ(d(n+b))이며 자리당 비트 r ≈ log₂ n이 최적, 버킷 정렬은 균등 분포에서 E[nᵢ²]=2−1/n으로 기대 Θ(n)이다. 대가는 키 범위·분포 가정과 O(n+k) 메모리다.",
 "essay": {
  "q": "비교하지 않는 정렬에 대하여 가. 비교 정렬의 하한 Ω(n log n)과 이를 깨는 원리 나. 계수 정렬과 기수 정렬(LSD·MSD)의 동작 과정·복잡도·안정성의 역할 다. 버킷 정렬의 평균 O(n) 조건과 실무 적용 시 고려사항",
  "intro": "비교 정렬은 결정 트리 모델에서 Ω(n log n)이 한계지만, 키 구조를 이용해 주소 연산을 쓰는 계수·기수·버킷 정렬은 조건이 맞으면 선형 시간에 정렬한다.",
  "body": [
   "결정 트리: n! 잎 → 높이 log₂ n! ≈ n log n, 비교(1비트) 모델 한정이며 인덱싱은 log₂ k비트 정보 → 모델 밖",
   "계수 정렬: 빈도·누적합·역순 배치 3단계, Θ(n+k), 안정성 근거, 예시 배열 추적",
   "LSD 기수: 자리별 안정 정렬과 귀납적 정당성, Θ(d(n+b)), 자리당 비트 r ≈ log₂ n 선택, MSD의 가변 문자열·접두부 조사",
   "버킷 정렬: 균등 분포 E[nᵢ²]=2−1/n → 기대 Θ(n), 치우침 시 Θ(n²), 표본 기반 경계(샘플 정렬), 비교표",
   "실무: GPU 기수 정렬, 키 정규화, 접미사 배열 접두사 배가, 분산 정렬의 데이터 스큐, 메모리·캐시 비용"
  ],
  "concl": "선형 시간 정렬은 하한을 \"어긴\" 것이 아니라 가정을 바꾼 것이므로, 키 범위·분포·메모리 조건을 검증한 뒤에만 비교 정렬보다 유리하다.",
  "kw": [
   "결정 트리",
   "Ω(n log n)",
   "계수 정렬",
   "누적합",
   "안정",
   "LSD",
   "O(d(n+b))",
   "균등 분포",
   "버킷"
  ]
 },
 "rel": [
  "fd-lowerbound",
  "ap-string-index",
  "dt-parallel"
 ]
}
);
