/* 알고리즘 코넬 노트 데이터 (ap6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ap-crypto",
 "s": "ap",
 "area": "보안·AI",
 "title": "암호 알고리즘의 수학적 원리",
 "kw": [
  "모듈러 거듭제곱",
  "확장 유클리드",
  "RSA",
  "이산로그",
  "해시 충돌 저항",
  "쇼어·그로버",
  "ML-KEM",
  "상수 시간 구현"
 ],
 "cues": [
  [
   "RSA 복호화가 원래 평문을 돌려주는 이유(정당성)를 증명하라.",
   "ed ≡ 1 (mod φ(n))이므로 ed = 1 + kφ(n). gcd(m, n) = 1이면 오일러 정리로 m^ed = m·(m^φ(n))^k ≡ m (mod n). gcd(m, n) ≠ 1인 경우도 mod p, mod q에서 각각 성립(페르마 소정리 또는 m ≡ 0)하므로 중국인의 나머지 정리(CRT)로 mod n에서 성립한다."
  ],
  [
   "빠른 거듭제곱과 확장 유클리드의 복잡도는?",
   "① 반복 제곱법은 지수 e의 비트 수 k만큼 제곱 + 최대 k번 곱셈 → O(log e)회 모듈러 곱셈, k비트 곱셈을 교과서식 O(k²)로 보면 RSA 연산 전체 O(k³). ② 확장 유클리드는 라메 정리에 따라 O(log n) 단계(최악 입력은 연속 피보나치 수), 역원 계산에 쓰인다."
  ],
  [
   "RSA·DH·ECC가 기대는 어려운 문제와 128비트 보안에 필요한 키 길이는?",
   "RSA는 소인수분해(고전 최선 GNFS 준지수 시간), DH는 유한체 이산로그(역시 GNFS 계열), ECC는 타원곡선 이산로그(일반 공격은 폴라드 로 O(√n)뿐). 그래서 128비트 보안에 RSA·DH는 약 3072비트, ECC는 약 256비트면 된다. 셋 다 쇼어 알고리즘으로 다항 시간에 풀린다."
  ],
  [
   "암호 해시 함수의 세 가지 안전성 성질과 생일 공격의 의미는?",
   "① 역상 저항: h(x) = y인 x를 찾기 어려움(2ⁿ) ② 제2 역상 저항 ③ 충돌 저항: h(x) = h(x′)인 임의의 쌍(생일 역설로 약 2^(n/2)). 그래서 SHA-256의 충돌 저항은 128비트. SHA-2는 머클-담고르 구조라 길이 확장 공격이 가능해 MAC에는 HMAC을 쓰고, SHA-3(Keccak 스펀지, FIPS 202)는 이 문제가 없다."
  ],
  [
   "쇼어와 그로버가 암호에 주는 영향은 어떻게 다른가?",
   "쇼어는 주기 찾기로 소인수분해·이산로그(ECC 포함)를 다항 시간에 풀어 RSA·DH·ECC를 근본적으로 깨므로 알고리즘 교체(PQC)가 필요하다. 그로버는 전수 탐색을 O(√N)으로 줄이는 이차 가속이라 대칭키 보안 비트를 이론상 절반으로 줄일 뿐이고, 병렬화가 어려워 실질 위협은 더 작다. NIST IR 8547(2026.10)도 AES-128/192/256은 전환 대상이 아니라고 본다."
  ],
  [
   "NIST PQC 표준 현황(2026년 12월 기준)을 요약하라.",
   "2024.8.13 FIPS 203 ML-KEM(격자 KEM, Kyber), FIPS 204 ML-DSA(격자 서명, Dilithium), FIPS 205 SLH-DSA(해시 기반 서명, SPHINCS+) 확정. 2025.3.11 코드 기반 KEM HQC를 ML-KEM의 백업으로 선정(당시 약 1년 내 초안·2027년 최종 예정이었으나 2026.12 현재 초안 미공개). Falcon 기반 FN-DSA(FIPS 206)는 아직 초안 미공개. IR 8547은 양자 취약 공개키를 2030년 이후 폐기 예고(deprecated), 2035년 이후 사용 금지(disallowed)로 정했다."
  ],
  [
   "상수 시간 구현이 필요한 이유와 대표 기법은?",
   "분기·메모리 접근·조기 반환이 비밀값에 따라 달라지면 실행 시간·캐시·전력으로 비밀이 샌다(Kocher 타이밍 공격). 기법: ① 비밀 의존 분기 대신 비트 마스크 선택 ② 비밀 인덱스 테이블 조회 금지 ③ 몽고메리 사다리(비트마다 같은 연산) ④ RSA 블라인딩 ⑤ MAC·토큰 비교에 hmac.compare_digest 같은 상수 시간 비교."
  ]
 ],
 "notes": "## 1. 수학적 기반: 모듈러 연산\n- 공개키 암호는 \"한 방향은 다항 시간, 역방향은 (고전적으로) 초다항 시간\"인 수론 문제 위에 선다.\n- 오일러 정리 a^φ(n) ≡ 1 (mod n), gcd(a, n) = 1. 페르마 소정리는 n이 소수인 특수형.\n- 반복 제곱법: 지수를 이진수로 보고 비트마다 제곱, 1인 비트에서 곱함 → O(log e)회 곱셈.\n- 확장 유클리드: ax + by = gcd(a, b)인 x, y를 O(log min(a, b)) 단계에 구함 → 모듈러 역원.\n\n~~~python\n# 빠른 거듭제곱(우→좌 이진법)과 확장 유클리드 — 단계 추적\ndef modpow(b, e, m, trace=False):\n    r, step, b = 1, 0, b % m\n    while e:\n        if e & 1:\n            r = r * b % m\n        if trace:\n            print(f'step{step}: bit={e & 1} r={r} base={b}')\n        b, e, step = b * b % m, e >> 1, step + 1\n    return r\n\ndef egcd(a, b):                  # 불변식: old_r = a·old_s + b·old_t\n    old_r, r, old_s, s, old_t, t = a, b, 1, 0, 0, 1\n    while r:\n        q = old_r // r\n        old_r, r = r, old_r - q * r\n        old_s, s = s, old_s - q * s\n        old_t, t = t, old_t - q * t\n    return old_r, old_s, old_t\n\nprint(modpow(7, 13, 11, trace=True))   # 13 = 1101₂ → 2\nprint(egcd(240, 46))                   # → (2, -9, 47)\ng, x, _ = egcd(17, 3120)\nprint(x % 3120)                        # → 2753 (17의 역원 mod 3120)\nimport random\nrandom.seed(1)\nfor _ in range(1000):\n    b, e, m = random.randrange(1, 10**9), random.randrange(10**6), random.randrange(2, 10**9)\n    assert modpow(b, e, m) == pow(b, e, m)\nprint('modpow == pow 1000건 일치')\n# 출력: step0: bit=1 r=7 base=7 / step1: bit=0 r=7 base=5 / step2: bit=1 r=10 base=3 / step3: bit=1 r=2 base=9\n~~~\n\n## 2. RSA: 키 생성·정당성·안전성\n- 키 생성: 큰 소수 p, q → n = pq, φ(n) = (p-1)(q-1), gcd(e, φ) = 1인 e(보통 65537), d = e⁻¹ mod φ.\n- 암호화 c = m^e mod n, 복호화 m = c^d mod n. 정당성은 ed = 1 + kφ와 오일러 정리(+CRT).\n- 안전성: n에서 p, q를 구하면 d가 바로 나온다. 고전 최선은 일반 수체 체(GNFS, 준지수 시간). 교과서 RSA는 결정적·가단적이라 실무는 OAEP(암호화)·PSS(서명) 패딩 필수.\n\n~~~python\n# ⚠ 교육용 장난감 RSA — 작은 소수·패딩 없음. 실제 사용 금지(즉시 깨짐)\nfrom math import gcd\np, q, e = 61, 53, 17\nn, phi = p * q, (p - 1) * (q - 1)\nassert gcd(e, phi) == 1\nd = pow(e, -1, phi)\nprint(n, phi, d)                     # → 3233 3120 2753\nc = pow(65, e, n)\nprint(c, pow(c, d, n))               # → 2790 65\n# CRT 복호화: mod p, mod q에서 따로 계산 후 결합(약 3~4배 빠름)\nm1, m2 = pow(c, d % (p - 1), p), pow(c, d % (q - 1), q)\nprint(m2 + (pow(q, -1, p) * (m1 - m2) % p) * q)   # → 65\n# 약점: 곱셈 준동형 — 키 없이 암호문을 곱해 평문 12×5를 만든다\nc_ab = pow(12, e, n) * pow(5, e, n) % n\nprint(pow(c_ab, d, n))               # → 60\n# n이 작으면 소인수분해로 개인키 즉시 복구\nf = next(k for k in range(2, n) if n % k == 0)\nprint(f, n // f, pow(e, -1, (f - 1) * (n // f - 1)) == d)   # → 53 61 True\n~~~\n\n## 3. 이산로그·디피-헬만·타원곡선\n| 방식 | 어려운 문제 | 고전 최선 공격 | 양자 공격 | 128비트 보안 크기 |\n|---|---|---|---|---|\n| RSA | 소인수분해 | GNFS(준지수) | 쇼어 다항 | n 약 3072비트 |\n| DH(유한체) | 이산로그 | GNFS 계열 | 쇼어 다항 | p 약 3072비트 |\n| ECDH·ECDSA | 타원곡선 이산로그 | 폴라드 로 O(√n) | 쇼어 다항 | 약 256비트 곡선 |\n| ML-KEM | 모듈 격자(MLWE) | 격자 축소(지수) | 알려진 다항 공격 없음 | ML-KEM-512(범주 1) |\n\n~~~python\n# 디피-헬만 + 이산로그 공격: 아기걸음-거인걸음 O(√p) 시간·메모리\nfrom math import isqrt\np, g = 2_147_483_647, 7              # 2³¹-1(소수), 7은 원시근 — 장난감 크기\na, b = 1_234_567, 7_654_321          # 각자의 비밀\nA, B = pow(g, a, p), pow(g, b, p)    # 공개값\nprint(pow(B, a, p) == pow(A, b, p))  # → True (공유 비밀 일치)\n\ndef bsgs(g, h, p):\n    m = isqrt(p - 1) + 1\n    table, cur = {}, 1\n    for j in range(m):               # 아기 걸음 g^j 저장\n        table.setdefault(cur, j); cur = cur * g % p\n    step, gamma = pow(g, -m, p), h\n    for i in range(m):               # 거인 걸음 h·g^(-im)\n        if gamma in table:\n            return i * m + table[gamma], m\n        gamma = gamma * step % p\n\nx, m = bsgs(g, A, p)\nprint(x == a, m)                     # → True 46341 (√p 규모 → 31비트 군은 즉시 깨짐)\n~~~\n\n## 4. 해시 함수와 부채널\n- 역상·제2 역상·충돌 저항. n비트 해시의 충돌은 생일 역설로 약 2^(n/2).\n- SHA-2는 머클-담고르(길이 확장 공격 → HMAC 사용), SHA-3는 Keccak 스펀지(FIPS 202).\n- 부채널: 비밀값에 따라 분기·메모리 접근·조기 반환이 달라지면 시간·캐시·전력으로 샌다.\n\n~~~python\n# 눈사태 효과 + 조기 반환 비교의 타이밍 누출(비교 횟수로 관찰)\nimport hashlib, hmac\nbits = lambda h: bin(int.from_bytes(h, 'big'))[2:].zfill(len(h) * 8)\nfor name in ('sha256', 'sha3_256'):\n    h1, h2 = hashlib.new(name, b'algorithm').digest(), hashlib.new(name, b'algorithn').digest()\n    print(name, sum(x != y for x, y in zip(bits(h1), bits(h2))))   # 입력 2비트 차이(m→n)\n# → sha256 136 / sha3_256 129  (256비트 중 약 절반이 바뀜)\n\ndef naive_eq(a, b):                  # 첫 불일치에서 반환 → 맞힌 접두 길이가 시간에 드러남\n    for i, (x, y) in enumerate(zip(a, b), 1):\n        if x != y:\n            return i\n    return len(a)\nsecret = b'7f3a9c1e5b2d8f40'\nfor guess in (b'0000000000000000', b'7f3a000000000000', b'7f3a9c1e5b2d0000'):\n    print(naive_eq(secret, guess), hmac.compare_digest(secret, guess))\n# → 1 False / 5 False / 13 False  (접두를 한 글자씩 맞혀 가는 공격 가능)\n~~~\n\n## 5. 양자 위협과 PQC 전환\n- 쇼어: 소인수분해·이산로그(ECC 포함)를 다항 시간에 → RSA·DH·ECC 교체 필요. 그로버: 대칭키·해시에 이차 가속뿐 → NIST IR 8547(2026.10)은 AES-128/192/256 전환 불필요로 판단.\n- NIST 표준: 2024.8.13 FIPS 203 ML-KEM·204 ML-DSA·205 SLH-DSA. 2025.3.11 HQC(코드 기반 KEM) 추가 선정 — NIST는 약 1년 내 초안·2027년 최종을 예고했고, FIPS 207로 개발 중이나 2026.12 현재 초안 미공개. FN-DSA(Falcon, FIPS 206)는 2026.12 현재 초안 미공개.\n- IR 8547: 양자 취약 공개키(RSA·ECDSA·EdDSA·DH·ECDH)는 2030년 이후 deprecated, 2035년 이후 disallowed. ML-KEM은 768을 기본 권장.\n- 위협 추정: Gidney(2025)는 게이트 오류 0.1% 가정에서 RSA-2048을 100만 개 미만의 물리 큐비트로 1주 미만에 인수분해 가능하다고 추정(2019년 추정은 2000만 큐비트·8시간).\n- \"지금 수집, 나중에 해독(HNDL)\" 때문에 키 교환부터 X25519+ML-KEM-768 같은 하이브리드로 먼저 옮긴다.\n\n## 6. 실무 연결\n- TLS 1.3·SSH·mTLS(서비스 메시), 쿠버네티스 인증서(kube-apiserver·etcd·kubelet), cert-manager, 코드 서명(Sigstore). 암호 목록(CBOM)을 만들고 라이브러리 교체만으로 알고리즘을 바꿀 수 있는 암호 민첩성(crypto-agility) 확보가 핵심.\n\n> 기술사 포인트: RSA는 \"키 생성 → 정당성 증명 → 안전성 근거(소인수분해) → 양자 위협(쇼어)\" 순으로 쓰고, PQC는 표준 번호·발표일·2030/2035 일정과 하이브리드 전환 전략을 함께 제시한다.",
 "sum": "공개키 암호는 모듈러 거듭제곱(O(log e)회 곱셈)처럼 쉬운 방향과 소인수분해·이산로그처럼 어려운 역방향의 비대칭에 기댄다. 쇼어 알고리즘이 이 어려움을 무너뜨리므로 NIST는 2024년 ML-KEM·ML-DSA·SLH-DSA를 표준화하고 양자 취약 공개키를 2030년 이후 폐기 예고, 2035년 이후 금지하기로 했다. 구현에서는 수학만큼 상수 시간·패딩 같은 공학적 안전성이 중요하다.",
 "essay": {
  "q": "양자내성암호(PQC) 전환에 대하여 가. RSA·ECC가 양자컴퓨터에 취약한 수학적 이유 나. NIST PQC 표준(FIPS 203·204·205)과 HQC의 특징 다. 조직의 단계별 전환 전략과 구현 시 유의점",
  "intro": "공개키 암호의 안전성은 소인수분해·이산로그의 계산 난도에 기대며, 쇼어 알고리즘은 이를 다항 시간 문제로 바꾼다.",
  "body": [
   "RSA(소인수분해)·DH·ECC(이산로그)의 원리와 쇼어의 주기 찾기에 의한 붕괴, 그로버는 대칭키 이차 가속에 그침",
   "FIPS 203 ML-KEM(모듈 격자 KEM)·204 ML-DSA(격자 서명)·205 SLH-DSA(해시 기반 서명, 2024.8), HQC(코드 기반, 2025.3 선정, FIPS 207 개발 중·최종 2027 예정), FN-DSA 진행 상황",
   "전환 전략: 암호 자산 목록(CBOM) → HNDL 위험 높은 키 교환부터 하이브리드(X25519+ML-KEM-768) → 서명·PKI 전환, IR 8547의 2030 폐기 예고·2035 금지 일정 반영",
   "구현 유의점: 상수 시간 구현과 부채널, 키·서명 크기 증가에 따른 패킷·인증서 크기 영향, 암호 민첩성"
  ],
  "concl": "PQC 전환은 알고리즘 교체가 아니라 암호 민첩성을 갖춘 아키텍처로의 이행이며, 데이터 보존 기간을 고려해 키 교환부터 즉시 착수해야 한다.",
  "kw": [
   "소인수분해",
   "이산로그",
   "쇼어",
   "그로버",
   "ML-KEM",
   "ML-DSA",
   "SLH-DSA",
   "하이브리드",
   "암호 민첩성"
  ]
 },
 "rel": [
  "ap-quantum",
  "dt-randomized",
  "ap-computability"
 ]
},
{
 "id": "ap-ml-optim",
 "s": "ap",
 "area": "보안·AI",
 "title": "머신러닝 학습 알고리즘: 경사하강법과 역전파",
 "kw": [
  "손실 함수",
  "경사하강법",
  "SGD·미니배치",
  "모멘텀",
  "Adam·AdamW",
  "역전파",
  "기울기 소실",
  "볼록 최적화"
 ],
 "cues": [
  [
   "배치 GD·SGD·미니배치 GD를 비교하라.",
   "배치 GD는 전체 N개로 정확한 기울기를 구해 갱신당 O(Nd)·잡음 없음·메모리 큼. SGD는 샘플 1개로 갱신당 O(d)·잡음이 커서 지역 최소 탈출엔 유리하나 학습률 감쇠가 필요. 미니배치(32~수천)는 GPU 병렬성과 잡음의 절충으로 사실상 표준이다. 볼록·매끄러운 문제에서 GD는 O(1/k), SGD는 O(1/√k) 수렴 속도를 갖는다."
  ],
  [
   "학습률이 너무 크거나 작으면? 이차 함수에서 GD가 수렴하는 조건은?",
   "너무 작으면 수렴이 느리고, 너무 크면 진동·발산한다. 헤시안 최대 고윳값이 λmax(=L, 매끄러움 상수)일 때 고정 학습률 η < 2/λmax여야 수렴하고, 수렴 속도는 조건수 κ = λmax/λmin에 좌우되어 κ가 크면 좁은 골짜기에서 지그재그한다. 실무는 워밍업 + 코사인 감쇠 같은 스케줄을 쓴다."
  ],
  [
   "모멘텀·RMSProp·Adam·AdamW의 핵심 아이디어는?",
   "① 모멘텀: 기울기의 지수 이동 평균(속도)으로 일관된 방향을 가속, 진동 감쇠 ② RMSProp: 기울기 제곱의 이동 평균으로 좌표별 학습률을 정규화 ③ Adam: 1차·2차 모멘트 + 편향 보정(β1 = 0.9, β2 = 0.999) ④ AdamW: 가중치 감쇠를 기울기에 섞지 않고 갱신식에서 분리(decoupled)해 적응형 스케일링의 왜곡을 없앰."
  ],
  [
   "역전파가 효율적인 이유를 자동 미분 관점에서 설명하라.",
   "역전파는 역방향 모드 자동 미분이다. 계산 그래프를 위상 정렬 역순으로 한 번 훑으며 ∂L/∂v를 연쇄 법칙으로 누적하므로, 출력이 스칼라 손실 1개일 때 수억 개 파라미터의 기울기를 순전파의 상수배(보통 2~3배) 비용으로 얻는다. 순방향 모드는 입력 수만큼 패스가 필요하다. 대가는 순전파 활성값 저장 메모리이며 gradient checkpointing으로 재계산과 맞바꾼다."
  ],
  [
   "기울기 소실·폭주의 원인과 대책은?",
   "역전파는 층마다 Wᵀ·diag(f′)를 곱하므로 곱의 크기가 1보다 작으면 지수적으로 소실, 크면 폭주한다. 시그모이드는 σ′ ≤ 0.25라 깊어질수록 소실. 대책: ① ReLU 계열 활성화 ② Xavier·He 초기화 ③ BatchNorm·LayerNorm ④ 잔차 연결(항등 경로로 기울기 전달) ⑤ 기울기 클리핑(폭주) ⑥ LSTM·GRU 게이트."
  ],
  [
   "볼록 최적화와 딥러닝의 비볼록 최적화는 무엇이 다른가?",
   "볼록 함수는 지역 최소 = 전역 최소라 GD의 수렴이 보장되고 속도도 분석된다(선형 회귀, 로지스틱 회귀, SVM). 신경망 손실은 비볼록이지만 고차원에서는 나쁜 지역 최소보다 안장점·평탄 구간이 주된 장애이고, SGD 잡음과 모멘텀이 탈출을 돕는다. 과매개변수화된 망에서는 많은 지역 최소가 비슷한 손실을 갖는다는 경험적 관찰이 있다."
  ]
 ],
 "notes": "## 1. 정의\n- 학습 = 경험적 위험 최소화: min_w (1/N) ∑ ℓ(f(xᵢ; w), yᵢ). 회귀는 MSE, 분류는 교차 엔트로피(= 음의 로그 가능도).\n- 경사하강법: w ← w − η∇L(w). 볼록·L-매끄러움이면 O(1/k), 강볼록이면 선형 수렴 (1 − μ/L)^k. 고정 η는 2/L 미만이어야 한다.\n\n| 구분 | 배치 GD | SGD(1개) | 미니배치 GD |\n|---|---|---|---|\n| 갱신당 비용 | O(Nd) | O(d) | O(Bd) |\n| 기울기 잡음 | 없음 | 큼 | B에 반비례 |\n| 볼록 수렴률 | O(1/k) | O(1/√k) | O(1/√k), 상수 개선 |\n| 하드웨어 활용 | 메모리 부담 | 병렬성 낮음 | GPU에 최적 |\n\n~~~python\n# 배치 GD vs SGD vs 미니배치 — 선형회귀 y = 3x₁ − 2x₂ + 1 + 잡음\nimport numpy as np\nrng = np.random.default_rng(0)\nN = 1000\nX = np.c_[rng.normal(size=(N, 2)), np.ones(N)]          # 마지막 열 = 절편\ny = X @ np.array([3.0, -2.0, 1.0]) + 0.1 * rng.normal(size=N)\nmse = lambda w: float(np.mean((X @ w - y) ** 2))\n\ndef train(batch, lr, epochs=20):\n    w, updates = np.zeros(3), 0\n    for _ in range(epochs):\n        idx = rng.permutation(N)\n        for s in range(0, N, batch):\n            b = idx[s:s + batch]\n            w -= lr * 2 * X[b].T @ (X[b] @ w - y[b]) / len(b)   # ∇MSE\n            updates += 1\n    return w, updates\n\nfor name, batch, lr in [('배치 GD', N, 0.1), ('SGD(1)', 1, 0.01), ('미니배치(32)', 32, 0.05)]:\n    w, u = train(batch, lr)\n    print(name, u, np.round(w, 2), round(mse(w), 4))\n# → 배치 GD 20 [ 2.97 -1.98  0.98] 0.0111      (20 에폭 = 갱신 20회뿐, 덜 수렴)\n# → SGD(1) 20000 [ 3.01 -2.01  1.  ] 0.0099\n# → 미니배치(32) 640 [ 2.99 -2.    1.  ] 0.0096 (잡음 하한 0.01 근처)\n~~~\n\n## 2. 모멘텀과 적응형 학습률\n| 방법 | 갱신 아이디어 | 장점 | 주의 |\n|---|---|---|---|\n| 모멘텀 | v ← βv + g, w ← w − ηv | 좁은 골짜기 가속 | β·η 동시 조정 |\n| RMSProp | r ← ρr + (1−ρ)g², 좌표별 g/√r | 스케일 차이 자동 보정 | 고정 η면 최솟값 근처 진동 |\n| Adam | 1차·2차 모멘트 + 편향 보정 | 기본값으로 잘 동작 | 일반화가 SGD보다 나쁠 때도 |\n| AdamW | Adam + 분리된 가중치 감쇠 | 정규화가 의도대로 | 파라미터당 상태 2개(메모리) |\n\n~~~python\n# 조건수 100인 f(x,y) = ½(x² + 100y²), 시작점 (10, 1)\nimport numpy as np\nH = np.array([1.0, 100.0])\nf = lambda w: 0.5 * float(np.sum(H * w * w))\n\ndef run(step, iters=1000, tol=1e-4):\n    w, s, hit = np.array([10.0, 1.0]), {}, None\n    for t in range(1, iters + 1):\n        w = step(w, H * w, s, t)                 # ∇f = H·w\n        if f(w) > 1e6:\n            return '발산'\n        if hit is None and f(w) < tol:\n            hit = t\n    return f'f<1e-4 도달 {hit or \"미도달\"}, 1000회 후 f={f(w):.1e}'\n\ndef gd(lr): return lambda w, g, s, t: w - lr * g\ndef momentum(lr, b=0.9):\n    def st(w, g, s, t):\n        s['v'] = b * s.get('v', 0) + g; return w - lr * s['v']\n    return st\ndef rmsprop(lr, rho=0.9):\n    def st(w, g, s, t):\n        s['r'] = rho * s.get('r', 0) + (1 - rho) * g * g; return w - lr * g / (np.sqrt(s['r']) + 1e-8)\n    return st\ndef adamw(lr, b1=0.9, b2=0.999, wd=0.0):        # wd > 0이면 AdamW\n    def st(w, g, s, t):\n        s['m'] = b1 * s.get('m', 0) + (1 - b1) * g\n        s['v'] = b2 * s.get('v', 0) + (1 - b2) * g * g\n        mh, vh = s['m'] / (1 - b1 ** t), s['v'] / (1 - b2 ** t)   # 편향 보정\n        return w - lr * (mh / (np.sqrt(vh) + 1e-8) + wd * w)\n    return st\n\nfor name, opt in [('GD η=0.021', gd(0.021)), ('GD η=0.019', gd(0.019)), ('모멘텀', momentum(0.01)),\n                  ('RMSProp', rmsprop(0.01)), ('Adam', adamw(0.1))]:\n    print(name, run(opt))\n# → GD η=0.021 발산                       (η > 2/λmax = 0.02)\n# → GD η=0.019 f<1e-4 도달 343, 1000회 후 f=1.1e-15\n# → 모멘텀 f<1e-4 도달 124, 1000회 후 f=1.9e-44\n# → RMSProp f<1e-4 도달 미도달, 1000회 후 f=2.8e-02  (보폭≈η로 진동 → 스케줄 필요)\n# → Adam f<1e-4 도달 261, 1000회 후 f=1.6e-40\n~~~\n\n## 3. 역전파 = 역방향 모드 자동 미분\n- 계산 그래프를 위상 정렬 역순으로 한 번 훑으며 ∂L/∂v += ∂L/∂u · ∂u/∂v. 스칼라 손실 기준 비용은 순전파의 상수배.\n- 메모리는 활성값 저장이 지배 → gradient checkpointing으로 √(층 수) 수준까지 줄이고 재계산과 맞바꾼다.\n\n~~~python\n# 스칼라 역방향 모드 AD + gradient check(중앙 차분)\nimport math\nclass V:\n    def __init__(s, x, ps=()): s.x, s.g, s.ps = x, 0.0, ps   # ps: (부모, 국소 미분)\n    def __add__(s, o): return V(s.x + o.x, ((s, 1.0), (o, 1.0)))\n    def __mul__(s, o): return V(s.x * o.x, ((s, o.x), (o, s.x)))\n    def tanh(s):\n        t = math.tanh(s.x); return V(t, ((s, 1 - t * t),))\n    def backward(s):\n        order, seen = [], set()\n        def topo(v):\n            if id(v) not in seen:\n                seen.add(id(v)); [topo(p) for p, _ in v.ps]; order.append(v)\n        topo(s); s.g = 1.0\n        for v in reversed(order):               # 출력 → 입력\n            for p, local in v.ps:\n                p.g += v.g * local\n\ndef loss(w1, w2, b):                            # L = tanh(2w1 − w2 + b)²\n    a = (w1 * V(2.0) + w2 * V(-1.0) + b).tanh(); return a * a\n\np = [0.5, -0.3, 0.1]\nvs = [V(x) for x in p]\nL = loss(*vs); L.backward()\nprint(round(L.x, 6), [round(v.g, 6) for v in vs])   # → 0.783848 [0.765484, -0.382742, 0.382742]\nh = 1e-6\nfor i, v in enumerate(vs):\n    up = [V(x + h * (j == i)) for j, x in enumerate(p)]\n    dn = [V(x - h * (j == i)) for j, x in enumerate(p)]\n    assert abs((loss(*up).x - loss(*dn).x) / (2 * h) - v.g) < 1e-6\nprint('gradient check 통과')\n~~~\n\n## 4. 기울기 소실·폭주\n~~~python\n# 깊이별 첫 층 기울기 노름: 시그모이드(Xavier) vs ReLU(He)\nimport numpy as np\nrng = np.random.default_rng(0)\nwidth, x = 64, rng.normal(size=64)\ndef grad_norm(depth, act):\n    h, cache = x, []\n    for _ in range(depth):\n        scale = np.sqrt((1 if act == 'sigmoid' else 2) / width)\n        W = rng.normal(scale=scale, size=(width, width)); z = W @ h\n        if act == 'sigmoid':\n            h = 1 / (1 + np.exp(-z)); d = h * (1 - h)   # σ′ ≤ 0.25\n        else:\n            h = np.maximum(z, 0); d = (z > 0) * 1.0\n        cache.append((W, d))\n    g = np.ones(width)\n    for W, d in reversed(cache):                         # g ← Wᵀ(g ⊙ f′(z))\n        g = W.T @ (g * d)\n    return np.linalg.norm(g)\nfor depth in (5, 20, 50):\n    print(depth, f'{grad_norm(depth, \"sigmoid\"):.1e}', f'{grad_norm(depth, \"relu\"):.1e}')\n# → 5 5.9e-03 1.6e+01 / 20 2.6e-12 4.4e+01 / 50 1.5e-31 5.3e+01\n~~~\n- 대책: ReLU 계열, He·Xavier 초기화, 정규화 층, 잔차 연결(항등 경로), 기울기 클리핑.\n\n## 5. 실무 연결·최신 동향\n- 분산 학습은 데이터 병렬(링 all-reduce로 기울기 평균) + 옵티마이저 상태 분할(ZeRO·FSDP). AdamW는 파라미터당 m, v 두 상태를 두므로 fp32 상태만 파라미터의 2배 메모리 → GPU 용량 산정의 핵심.\n- 혼합 정밀도(bf16·fp16)는 손실 스케일링으로 소실을 막는다. 대형 모델은 워밍업 + 코사인 감쇠가 일반적.\n\n> 기술사 포인트: 경사하강법 변형 문제는 \"갱신식 → 비교표(비용·잡음·수렴률) → 학습률 조건(η < 2/L) → 실험 추적\"으로 쓰고, 역전파는 연쇄 법칙과 역방향 모드 AD의 비용 논리로 설명한다.",
 "sum": "학습은 손실의 경사를 따라 내려가는 반복 최적화이며, 배치·확률적·미니배치 GD는 갱신당 비용과 기울기 잡음을 맞바꾼다. 모멘텀·RMSProp·Adam(W)은 조건수가 큰 지형에서 진동을 줄이고 좌표별 스케일을 보정한다. 기울기는 역방향 모드 자동 미분(역전파)으로 순전파의 상수배 비용에 얻으며, 깊은 망에서는 활성화·초기화·정규화·잔차 연결로 기울기 소실을 막는다.",
 "essay": {
  "q": "딥러닝 학습 알고리즘에 대하여 가. 배치·확률적·미니배치 경사하강법 비교 나. 모멘텀·RMSProp·Adam·AdamW의 원리 다. 역전파와 기울기 소실 문제 및 대책",
  "intro": "신경망 학습은 비볼록 손실을 경사 정보만으로 최소화하는 대규모 반복 최적화 문제다.",
  "body": [
   "GD 변형 비교: 갱신당 비용 O(Nd)/O(d)/O(Bd), 잡음, 수렴률(O(1/k) vs O(1/√k)), 학습률 조건 η < 2/L과 조건수",
   "모멘텀(속도 누적)·RMSProp(좌표별 정규화)·Adam(1·2차 모멘트+편향 보정)·AdamW(분리된 가중치 감쇠) 비교표",
   "역전파 = 역방향 모드 자동 미분: 연쇄 법칙, 비용 순전파의 상수배, 활성값 메모리와 체크포인팅",
   "기울기 소실·폭주: σ′ ≤ 0.25의 곱, ReLU·He 초기화·정규화·잔차 연결·클리핑"
  ],
  "concl": "옵티마이저 선택은 수렴 속도뿐 아니라 메모리(상태 수)·분산 통신·일반화까지 고려한 시스템 설계 문제다.",
  "kw": [
   "미니배치",
   "학습률",
   "조건수",
   "모멘텀",
   "Adam",
   "AdamW",
   "역전파",
   "연쇄 법칙",
   "기울기 소실"
  ]
 },
 "rel": [
  "ap-ml-classic",
  "dt-parallel",
  "dt-metaheuristic"
 ]
},
{
 "id": "ap-ml-classic",
 "s": "ap",
 "area": "보안·AI",
 "title": "기계학습 기본 알고리즘: 분류·군집·평가",
 "kw": [
  "k-최근접 이웃",
  "결정 트리",
  "정보 이득·지니",
  "랜덤 포레스트·부스팅",
  "k-평균·k-means++",
  "DBSCAN",
  "교차 검증",
  "정밀도·재현율·AUC"
 ],
 "cues": [
  [
   "k-NN의 학습·예측 복잡도와 k 선택이 미치는 영향은?",
   "학습은 저장뿐(게으른 학습)이고 예측은 질의마다 O(nd) 거리 계산(KD-트리는 저차원에서만 효과, 고차원은 HNSW 같은 근사 최근접 이웃). k가 작으면 분산이 커서 과적합(k = 1은 훈련 오차 0), 크면 편향이 커져 과소적합. 거리 기반이라 특성 스케일링이 필수이고 차원의 저주에 약하다."
  ],
  [
   "결정 트리에서 엔트로피·정보 이득·지니 불순도를 정의하고 분할 기준을 설명하라.",
   "엔트로피 H = −∑pᵢ log₂ pᵢ, 정보 이득 = H(부모) − ∑(|자식|/|부모|)·H(자식), 지니 = 1 − ∑pᵢ². 매 노드에서 이득(불순도 감소)이 최대인 특성으로 탐욕적으로 분할한다. ID3는 정보 이득, C4.5는 값이 많은 특성 편향을 줄인 이득비, CART는 지니와 이진 분할을 쓴다. 최적 트리 찾기는 NP-hard라 탐욕 + 가지치기를 쓴다."
  ],
  [
   "랜덤 포레스트와 그래디언트 부스팅의 차이는?",
   "랜덤 포레스트는 배깅: 부트스트랩 표본 + 노드마다 특성 무작위 부분집합으로 깊은 트리를 독립적으로 만들어 평균 → 분산 감소, 병렬 학습, OOB 오차로 검증. 그래디언트 부스팅은 얕은 트리를 순차적으로 더하며 각 트리가 현재 손실의 음의 기울기(잔차)를 적합 → 편향 감소, 학습률·트리 수 조정 필요(XGBoost·LightGBM). 표 형식 데이터에서 강력하다."
  ],
  [
   "k-평균(로이드) 알고리즘이 반드시 종료하는 이유와 한계는?",
   "배정 단계(가장 가까운 중심)와 갱신 단계(군집 평균) 모두 SSE를 증가시키지 않고, 가능한 분할 수가 유한하므로 반드시 수렴한다. 반복당 O(nkd). 다만 지역 최적일 뿐이고(전역 최적은 NP-hard), k를 미리 정해야 하며, 구형·비슷한 크기 군집을 가정하고 이상치에 민감하다. k-means++ 초기화는 기대 O(log k) 근사를 보장한다."
  ],
  [
   "계층적 군집과 DBSCAN은 k-평균과 무엇이 다른가?",
   "계층적(병합) 군집은 k 없이 덴드로그램을 만들고 단일·완전·평균·Ward 연결로 거리를 정의하며 O(n²) 메모리가 필요하다. DBSCAN은 eps 반경 안 이웃이 minPts 이상인 핵심점에서 밀도로 확장해 임의 모양 군집과 노이즈를 찾고 k가 필요 없지만, 밀도가 다른 군집이 섞이면 eps 선택이 어렵다. 공간 색인을 쓰면 평균 O(n log n) 정도다."
  ],
  [
   "정밀도·재현율·F1·ROC-AUC를 정의하고 언제 무엇을 쓰는지 설명하라.",
   "정밀도 = TP/(TP+FP)(양성 예측 중 정답), 재현율 = TP/(TP+FN)(실제 양성 중 탐지), F1 = 조화 평균. ROC-AUC는 임계값 전 범위의 TPR-FPR 곡선 면적이자 \"무작위 양성 점수가 무작위 음성 점수보다 클 확률\". 오탐 비용이 크면 정밀도, 놓침 비용이 크면(장애·사기 탐지) 재현율, 극단적 불균형이면 PR-AUC가 더 정직하다."
  ],
  [
   "교차 검증과 과적합 방지의 원리는?",
   "k-겹 교차 검증은 데이터를 k개로 나눠 하나씩 검증용으로 돌려 평균 성능을 추정해 분할 운을 줄이고 하이퍼파라미터를 고른다. 시계열은 시간 순서를 지키는 분할을 쓴다. 과적합은 편향-분산 트레이드오프에서 분산 쪽 실패이며 정규화, 가지치기, 앙상블, 데이터 증강으로 줄인다. 전처리를 분할 전에 하면 데이터 누수가 생긴다."
  ]
 ],
 "notes": "## 1. 개념과 비교\n| 알고리즘 | 유형 | 학습 | 예측 | 핵심 가정·특징 |\n|---|---|---|---|---|\n| k-NN | 지도(게으른) | O(1) 저장 | O(nd) | 가까우면 비슷, 스케일링 필수 |\n| 결정 트리 | 지도 | 약 O(d·n log n) | O(깊이) | 축 평행 분할, 해석 쉬움 |\n| 랜덤 포레스트 | 앙상블(배깅) | 트리 × T, 병렬 | O(T·깊이) | 분산 감소 |\n| 그래디언트 부스팅 | 앙상블(순차) | 트리 × T, 순차 | O(T·깊이) | 편향 감소, 표 데이터 강자 |\n| SVM | 지도 | O(n²)~O(n³) | O(서포트 벡터 수·d) | 마진 최대화, 커널 트릭 |\n| k-평균 | 비지도 | 반복당 O(nkd) | O(kd) | 구형 군집, k 지정 |\n| DBSCAN | 비지도 | 평균 O(n log n) | 해당 없음 | 밀도, 노이즈 분리 |\n\n## 2. 결정 트리: 탐욕적 분할\n- 엔트로피 H = −∑ pᵢ log₂ pᵢ, 정보 이득 = H(부모) − 가중 평균 H(자식), 지니 = 1 − ∑ pᵢ².\n- 최적 트리는 NP-hard → 매 노드 탐욕 선택 후 사전·사후 가지치기로 과적합 억제.\n\n~~~python\n# ID3: 엔트로피·지니로 분할 선택 후 재귀 구축 — 테니스 예제 축약 14건\nfrom collections import Counter\nfrom math import log2\n# 행 = (outlook, humidity, windy, play)  S/O/R = sunny/overcast/rain, H/N = high/normal\nD = [tuple(r) for r in 'SHFn SHTn OHFy RHFy RNFy RNTn ONTy SHFn SNFy RNFy SNTy OHTy ONFy RHTn'.split()]\nFEAT = ['outlook', 'humidity', 'windy']\ndef entropy(rows):\n    n = len(rows); return -sum(c / n * log2(c / n) for c in Counter(r[-1] for r in rows).values())\ndef gini(rows):\n    n = len(rows); return 1 - sum((c / n) ** 2 for c in Counter(r[-1] for r in rows).values())\ndef gain(rows, f, imp):                       # 부모 불순도 − 자식 가중 평균\n    sub = lambda v: [r for r in rows if r[f] == v]\n    return imp(rows) - sum(len(sub(v)) / len(rows) * imp(sub(v)) for v in set(r[f] for r in rows))\n\nprint('H(S) =', round(entropy(D), 3))         # → H(S) = 0.94  (yes 9, no 5)\nfor f in range(3):\n    print(FEAT[f], round(gain(D, f, entropy), 3), round(gain(D, f, gini), 3))\n# → outlook 0.247 0.116 / humidity 0.152 0.092 / windy 0.048 0.031  → 루트는 outlook\n\ndef build(rows, feats):\n    labels = Counter(r[-1] for r in rows)\n    if len(labels) == 1 or not feats:         # 순수 노드·특성 소진 → 잎\n        return labels.most_common(1)[0][0]\n    f = max(feats, key=lambda k: gain(rows, k, entropy))\n    rest = [k for k in feats if k != f]\n    return (FEAT[f], {v: build([r for r in rows if r[f] == v], rest) for v in sorted(set(r[f] for r in rows))})\ntree = build(D, [0, 1, 2])\nprint(tree)\n# → ('outlook', {'O': 'y', 'R': ('windy', {'F': 'y', 'T': 'n'}), 'S': ('humidity', {'H': 'n', 'N': 'y'})})\n~~~\n\n## 3. 앙상블\n- 배깅·랜덤 포레스트: 상관이 낮은 트리 평균 → 분산 감소. 부스팅: 잔차(음의 기울기)를 순차 적합 → 편향 감소, 히스토그램 분할(LightGBM)로 대용량 처리.\n\n## 4. 군집: k-평균과 대안\n- 로이드: 배정(최근접 중심) ↔ 갱신(평균) 반복. 두 단계 모두 SSE 비증가 + 분할 수 유한 → 종료. 결과는 지역 최적.\n- k-means++: 기존 중심까지 거리² D(x)²에 비례해 다음 중심 샘플링 → 기대 O(log k) 근사.\n\n~~~python\n# 로이드 + k-means++ (numpy), SSE 단조 감소 확인과 초기화 비교\nimport numpy as np\nrng = np.random.default_rng(42)\nX = np.vstack([c + rng.normal(scale=0.8, size=(100, 2)) for c in [[0, 0], [6, 0], [3, 5]]])\ndef kmeanspp(X, k):\n    C = [X[rng.integers(len(X))]]\n    for _ in range(1, k):\n        d2 = np.min(((X[:, None] - np.array(C)[None]) ** 2).sum(-1), axis=1)\n        C.append(X[rng.choice(len(X), p=d2 / d2.sum())])     # D² 비례 샘플링\n    return np.array(C)\ndef lloyd(X, C):\n    hist = []\n    while True:\n        d2 = ((X[:, None] - C[None]) ** 2).sum(-1)\n        lab = d2.argmin(1)                                      # 배정\n        hist.append(float(d2[np.arange(len(X)), lab].sum()))    # SSE\n        newC = np.array([X[lab == j].mean(0) if np.any(lab == j) else C[j] for j in range(len(C))])\n        if np.allclose(newC, C):\n            return C, hist\n        C = newC                                                # 갱신\nC, hist = lloyd(X, kmeanspp(X, 3))\nassert all(a >= b - 1e-9 for a, b in zip(hist, hist[1:]))      # SSE 비증가\nprint([round(h, 1) for h in hist], (np.round(C[np.argsort(C[:, 0])], 1) + 0.0).tolist())   # +0.0: -0.0 표기 제거\n# → [559.1, 362.7, 362.6] [[0.0, 0.0], [2.9, 5.0], [6.0, 0.0]]\nG = np.array([[x, y] for x in range(0, 40, 10) for y in (0, 10)])   # 군집 8개\nY = np.vstack([g + rng.normal(size=(50, 2)) for g in G])\nforgy = [lloyd(Y, Y[rng.choice(len(Y), 8, replace=False)])[1][-1] for _ in range(100)]\npp = [lloyd(Y, kmeanspp(Y, 8))[1][-1] for _ in range(100)]\nbest = min(forgy + pp)\nprint(sum(v > 1.5 * best for v in forgy), sum(v > 1.5 * best for v in pp))\n# → 82 20  (100회 중 나쁜 지역 최적 횟수: 무작위 초기화 vs k-means++)\n~~~\n- 계층적 군집(연결 방식별 결과 상이, O(n²) 메모리), DBSCAN(eps·minPts, 임의 모양·노이즈).\n\n## 5. 평가: 교차 검증과 지표\n~~~python\n# k-NN + 5-겹 교차 검증, F1과 AUC(맨-휘트니 U = ROC 면적) 직접 계산\nimport numpy as np\nrng = np.random.default_rng(7)\nn = 300\nX = np.vstack([rng.normal([0, 0], 1.2, (150, 2)), rng.normal([2, 2], 1.2, (150, 2))])\ny = np.r_[np.zeros(150, int), np.ones(150, int)]\nperm = rng.permutation(n); X, y = X[perm], y[perm]\ndef knn(Xtr, ytr, Xte, k):                    # 이웃 중 양성 비율 = 점수\n    d = ((Xte[:, None] - Xtr[None]) ** 2).sum(-1)\n    return ytr[np.argpartition(d, k - 1, axis=1)[:, :k]].mean(1)\ndef f1(y, s):\n    p = s >= 0.5; tp = np.sum(p & (y == 1))\n    prec, rec = tp / p.sum(), tp / (y == 1).sum()\n    return 2 * prec * rec / (prec + rec)\ndef auc(y, s):                                # P(양성 점수 > 음성 점수), 동점 0.5\n    pos, neg = s[y == 1], s[y == 0]\n    return np.mean((pos[:, None] > neg[None]) + 0.5 * (pos[:, None] == neg[None]))\ndef auc_roc(y, s):                            # ROC 사다리꼴 면적 — 위와 같아야 함\n    ths = np.r_[np.inf, np.unique(s)[::-1]]\n    return np.trapezoid([np.mean(s[y == 1] >= t) for t in ths], [np.mean(s[y == 0] >= t) for t in ths])\nfolds = np.array_split(np.arange(n), 5)\nfor k in (1, 5, 15, 51):\n    r = []\n    for te in folds:\n        tr = np.setdiff1d(np.arange(n), te); s = knn(X[tr], y[tr], X[te], k)\n        assert abs(auc(y[te], s) - auc_roc(y[te], s)) < 1e-9\n        r.append((f1(y[te], s), auc(y[te], s)))\n    print(k, np.round(np.mean(r, 0), 3))\nprint('k=1 훈련 F1', f1(y, knn(X, y, X, 1)))\n# → 1 [0.872 0.874] / 5 [0.887 0.948] / 15 [0.9   0.965] / 51 [0.896 0.964] / k=1 훈련 F1 1.0\n~~~\n- 훈련 데이터로 평가하면 k = 1이 완벽해 보인다(과적합). 교차 검증은 k = 15 부근을 고른다.\n\n## 6. 실무 연결\n- SRE: 메트릭 이상 탐지(재현율 우선, 알림 피로는 정밀도), 로그 템플릿 군집, 장애 티켓 분류. 표 데이터 예측은 그래디언트 부스팅이 기본 후보. 벡터 DB의 근사 k-NN(HNSW)은 k-NN의 대규모판.\n\n> 기술사 포인트: 분류·군집 문제는 \"알고리즘 원리(식) → 복잡도 → 장단점 비교표 → 평가 지표와 검증 방법\" 순으로 쓰고, 불균형 데이터에서 정확도 대신 재현율·PR-AUC를 쓰는 이유를 꼭 언급한다.",
 "sum": "k-NN·결정 트리·앙상블은 지도 학습, k-평균·계층·DBSCAN은 비지도 군집의 대표이며 각각 거리·불순도 감소·밀도라는 다른 가정을 갖는다. 결정 트리와 k-평균은 전역 최적이 NP-hard라 탐욕 분할·로이드 반복과 좋은 초기화(k-means++)로 지역 최적을 찾는다. 성능은 교차 검증으로 추정하고, 비용 구조에 맞춰 정밀도·재현율·F1·AUC를 고른다.",
 "essay": {
  "q": "기계학습 기본 알고리즘에 대하여 가. 결정 트리의 분할 기준(엔트로피·정보 이득·지니)과 구축 과정 나. k-평균 군집의 동작과 한계, 개선 기법 다. 분류 모델 평가 지표와 교차 검증",
  "intro": "기계학습 알고리즘은 데이터에 대한 가정(거리·불순도·밀도)과 최적화 방식(탐욕·반복)에 따라 성격이 갈린다.",
  "body": [
   "결정 트리: 엔트로피·정보 이득·지니 정의와 예제 계산, 탐욕 분할·가지치기, ID3·C4.5·CART 비교, 앙상블(RF·부스팅)로 확장",
   "k-평균: 로이드 반복과 SSE 단조 감소에 의한 수렴, O(nkd), 지역 최적·k 지정·구형 가정의 한계, k-means++·DBSCAN·계층 군집",
   "평가: 혼동 행렬, 정밀도·재현율·F1·ROC-AUC·PR-AUC, k-겹 교차 검증, 데이터 누수와 과적합",
   "실무 적용: 이상 탐지·로그 군집에서의 지표 선택과 운영"
  ],
  "concl": "모델 선택은 정확도 경쟁이 아니라 데이터 가정과 오류 비용에 맞는 알고리즘·지표를 고르는 문제다.",
  "kw": [
   "엔트로피",
   "정보 이득",
   "지니",
   "탐욕",
   "k-평균",
   "k-means++",
   "교차 검증",
   "재현율",
   "AUC"
  ]
 },
 "rel": [
  "ap-ml-optim",
  "ap-graph-apps",
  "dt-greedy"
 ]
},
{
 "id": "ap-quantum",
 "s": "ap",
 "area": "보안·AI",
 "title": "양자 알고리즘",
 "kw": [
  "큐비트·중첩·얽힘",
  "도이치-조사",
  "그로버 O(√N)",
  "쇼어·QFT",
  "VQE·QAOA",
  "BQP",
  "양자 오류 정정",
  "양자 우위"
 ],
 "cues": [
  [
   "큐비트·중첩·얽힘·측정을 설명하고 고전 시뮬레이션이 어려운 이유를 말하라.",
   "큐비트는 α|0⟩ + β|1⟩(|α|² + |β|² = 1)인 상태이고 측정하면 보른 규칙에 따라 확률 |α|², |β|²로 붕괴한다. n큐비트 상태는 2ⁿ개 복소 진폭이 필요하고, 얽힘 상태(예: 벨 상태 (|00⟩ + |11⟩)/√2)는 각 큐비트 상태의 곱으로 쓸 수 없다. 그래서 상태벡터 시뮬레이션 메모리가 2ⁿ에 비례(30큐비트에 complex128 기준 16GiB)한다."
  ],
  [
   "도이치-조사 알고리즘은 무엇을 보여 주는가?",
   "f: {0,1}ⁿ → {0,1}가 상수 또는 균형임이 보장될 때, 결정론적 고전 알고리즘은 최악 2^(n−1) + 1회 질의가 필요하지만 양자는 H^⊗n → 위상 오라클 → H^⊗n 후 측정 1회로 판별한다(|0…0⟩ 확률이 1이면 상수, 0이면 균형). 간섭으로 정보를 한 번에 모으는 원리를 보여 주지만 확률적 고전 알고리즘은 소수 질의로 높은 확률로 맞히므로 실용적 가속은 아니다."
  ],
  [
   "그로버 알고리즘의 동작과 최적 반복 수, 한계를 설명하라.",
   "균등 중첩에서 시작해 오라클(정답 진폭 부호 반전)과 확산(평균에 대한 반전)을 반복하면 상태가 2θ씩 회전한다(sin θ = 1/√N). 약 ⌊π/4·√N⌋회 후 정답 확률이 최대이고 더 돌리면 오히려 줄어든다. 비정렬 탐색 하한이 Ω(√N)이라 그로버는 최적이며, NP-완전 문제에 이차 가속만 줄 뿐 지수 가속은 주지 못한다."
  ],
  [
   "쇼어 알고리즘의 구조(고전·양자 부분)를 설명하라.",
   "① 무작위 a를 골라 gcd(a, N) 확인 ② 양자 부분: f(x) = aˣ mod N의 주기 r을 중첩 + 모듈러 거듭제곱 + 양자 푸리에 변환(QFT, O(n²) 게이트)으로 찾음 — 측정값 y는 sQ/r 근처 ③ 고전 후처리: y/Q를 연분수 전개해 r 추출 ④ r이 짝수이고 a^(r/2) ≢ −1이면 gcd(a^(r/2) ± 1, N)이 비자명 인수. 전체 다항 시간이며 비용 대부분은 모듈러 거듭제곱 회로다."
  ],
  [
   "VQE·QAOA 같은 변분 알고리즘은 무엇이며 한계는?",
   "매개변수화된 얕은 양자 회로로 상태를 만들고 기댓값(에너지·비용)을 측정한 뒤, 고전 최적화기가 매개변수를 갱신하는 하이브리드 루프다. VQE는 분자 바닥 상태 에너지, QAOA는 조합 최적화(MaxCut 등)를 노린다. 잡음 많은 NISQ 장치에 맞지만 성능 보장이 없고, 불모의 고원(기울기 소실)·측정 횟수 폭증·고전 휴리스틱 대비 우위 미입증이 한계다."
  ],
  [
   "BQP는 무엇이고 다른 복잡도 클래스와 어떤 관계인가?",
   "BQP는 양자 컴퓨터가 다항 시간에 오류 확률 1/3 이하로 푸는 결정 문제 클래스다. P ⊆ BPP ⊆ BQP ⊆ PSPACE가 알려져 있고, 소인수분해·이산로그는 BQP에 속하지만 NP-완전으로 알려져 있지 않다. NP-완전 문제가 BQP에 속한다는 증거는 없으므로 \"양자 컴퓨터는 모든 경우를 동시에 계산해 NP 문제를 푼다\"는 설명은 틀렸다."
  ],
  [
   "양자 오류 정정과 NISQ, 암호 전환 시점 논의를 정리하라.",
   "물리 큐비트 오류율(약 10⁻³)로는 긴 회로가 불가능해 표면 코드 등으로 여러 물리 큐비트를 논리 큐비트 하나로 묶는다. 오류율이 임계값 아래면 코드 거리를 늘릴수록 논리 오류가 지수적으로 준다(구글 Willow 2024: 거리 7, 거리 2 증가당 Λ = 2.14배 감소). Gidney(2025)는 RSA-2048 인수분해에 100만 개 미만 물리 큐비트·1주 미만을 추정했고, NIST는 2030년 폐기 예고·2035년 금지 일정을 정했다."
  ]
 ],
 "notes": "## 1. 게이트 모델의 기본\n- 큐비트 상태 α|0⟩ + β|1⟩, 측정 확률 |α|²·|β|²(보른 규칙). n큐비트 = 2ⁿ개 진폭의 단위 벡터, 게이트 = 유니터리 행렬.\n- 핵심 게이트: H(중첩), X·Z(반전·위상), CNOT(얽힘), 위상 회전 R_k(QFT에 사용).\n- 양자 가속의 원천은 \"병렬 계산\"이 아니라 진폭의 간섭: 오답 진폭은 상쇄, 정답 진폭은 보강되도록 회로를 설계한다.\n\n~~~python\n# 벨 상태(얽힘)와 도이치-조사(n=3) 상태벡터 시뮬레이션\nimport numpy as np\nfrom functools import reduce\nH = np.array([[1, 1], [1, -1]]) / np.sqrt(2)\nCNOT = np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])\nkron = lambda *ms: reduce(np.kron, ms)\nbell = CNOT @ kron(H, np.eye(2)) @ np.array([1, 0, 0, 0])\nprint([float(round(v, 3)) for v in bell])          # → [0.707, 0.0, 0.0, 0.707]\n# 슈미트 계수(2×2로 본 특이값)가 2개 이상 → 곱 상태로 분해 불가 = 얽힘\nprint([float(round(v, 3)) for v in np.linalg.svd(bell.reshape(2, 2))[1]])   # → [0.707, 0.707]\n\ndef deutsch_jozsa(f, n):\n    Hn = kron(*[H] * n)\n    psi = Hn @ np.eye(2 ** n)[0]                    # 균등 중첩\n    psi = np.array([(-1) ** f(x) for x in range(2 ** n)]) * psi   # 위상 오라클(|−⟩ 보조 큐비트와 동치)\n    return abs((Hn @ psi)[0]) ** 2                  # |000⟩ 확률: 1 상수 / 0 균형\nfor name, f in [('상수0', lambda x: 0), ('상수1', lambda x: 1),\n                ('균형LSB', lambda x: x & 1), ('균형패리티', lambda x: bin(x).count('1') % 2)]:\n    print(name, round(deutsch_jozsa(f, 3), 6))\n# → 상수0 1.0 / 상수1 1.0 / 균형LSB 0.0 / 균형패리티 0.0   (고전 결정론은 최악 5회 질의)\n~~~\n\n## 2. 그로버 탐색 O(√N)\n- 오라클 O(정답 부호 반전) + 확산 D = 2|s⟩⟨s| − I(평균에 대한 반전). 한 번의 G = DO는 2차원 평면에서 2θ 회전, sin θ = 1/√N.\n- k회 후 성공 확률 sin²((2k+1)θ) → k ≈ ⌊π/4·√N⌋. 비정렬 탐색 하한 Ω(√N)(BBBV)으로 최적.\n\n~~~python\n# 그로버 상태벡터 시뮬레이션: n=4(N=16), 정답 |1011⟩\nimport numpy as np\nn, target = 4, 11\nN = 2 ** n\npsi = np.full(N, 1 / np.sqrt(N))                    # H^⊗n|0000⟩\noracle = np.ones(N); oracle[target] = -1\ndiffusion = lambda v: 2 * v.mean() - v              # 평균에 대한 반전\ntheta = np.arcsin(1 / np.sqrt(N))\nprint('최적 반복', int(np.floor(np.pi / 4 * np.sqrt(N))))   # → 최적 반복 3\nfor k in range(1, 7):\n    psi = diffusion(oracle * psi)\n    assert abs(psi[target] ** 2 - np.sin((2 * k + 1) * theta) ** 2) < 1e-12\n    print(k, round(float(psi[target] ** 2), 4))\n# → 1 0.4727 / 2 0.9084 / 3 0.9613 / 4 0.5817 / 5 0.1255 / 6 0.0204  (지나치면 다시 감소)\n~~~\n\n## 3. 쇼어 알고리즘: 인수분해 → 주기 찾기\n- f(x) = aˣ mod N의 주기 r을 알면 a^r − 1 = (a^(r/2) − 1)(a^(r/2) + 1) ≡ 0 이므로 gcd로 인수를 얻는다.\n- 양자 부분: t큐비트(Q = 2ᵗ ≥ N²) 균등 중첩 → 모듈러 거듭제곱 → QFT → 측정 y ≈ sQ/r. 고전 부분: y/Q 연분수 전개로 r.\n- QFT는 O(n²) 게이트(근사 QFT는 더 적게), 고전 FFT의 O(n·2ⁿ)과 대비. 전체 비용은 모듈러 거듭제곱 회로가 지배.\n\n~~~python\n# 쇼어 주기 찾기 흉내: QFT = 정규화 DFT, 고전 후처리(연분수·gcd)\nimport numpy as np\nfrom fractions import Fraction\nfrom math import gcd\ndef shor(N, a, t):\n    Q = 2 ** t\n    fx = np.array([pow(a, x, N) for x in range(Q)])\n    P = np.zeros(Q)\n    for v in np.unique(fx):                         # 둘째 레지스터 측정값별 QFT 결과 합산\n        P += np.abs(np.fft.fft((fx == v) * 1.0) / Q) ** 2\n    peaks = np.flatnonzero(P > 0.02)\n    print(N, a, [int(y) for y in peaks], round(float(P[peaks].sum()), 2))\n    for y in peaks[1:]:\n        r = Fraction(int(y), Q).limit_denominator(N).denominator\n        if r % 2 == 0 and pow(a, r, N) == 1 and pow(a, r // 2, N) != N - 1:\n            return int(y), r, gcd(a ** (r // 2) - 1, N), gcd(a ** (r // 2) + 1, N)\nprint(shor(15, 7, 8))\nprint(shor(21, 2, 9))\n# → 15 7 [0, 64, 128, 192] 1.0           봉우리 = Q/r의 배수(r=4가 Q를 나눔)\n# → (64, 4, 3, 5)                        15 = 3 × 5\n# → 21 2 [0, 85, 86, 170, 171, 256, 341, 342, 426, 427] 0.9   r=6은 Q를 못 나눠 봉우리가 퍼짐\n# → (85, 6, 7, 3)                        85/512 ≈ 1/6 → 21 = 7 × 3\n~~~\n\n## 4. 알고리즘별 가속 정리\n| 알고리즘 | 문제 | 고전 최선 | 양자 | 성격 |\n|---|---|---|---|---|\n| 도이치-조사 | 상수/균형 판별 | 결정론 2^(n−1)+1 질의 | 1 질의 | 질의 복잡도 분리(교육용) |\n| 그로버 | 비정렬 탐색 | O(N) | O(√N) | 이차 가속, 최적 |\n| 쇼어 | 소인수분해·이산로그 | 준지수(GNFS) | 다항 | 초다항 가속 → 공개키 붕괴 |\n| VQE·QAOA | 바닥 에너지·조합 최적화 | 휴리스틱 | 휴리스틱 | 보장 없음, NISQ용 |\n\n## 5. 복잡도·하드웨어·전환 시점\n- 클래스: P ⊆ BPP ⊆ BQP ⊆ PSPACE. NP-완전 ⊆ BQP일 증거는 없다.\n- 오류 정정: 표면 코드는 오류율이 임계값 아래면 거리를 키울수록 논리 오류가 지수 감소. 구글 Willow(2024.12, 105큐비트)는 거리 7 표면 코드에서 거리 2 증가당 논리 오류 2.14배 감소, 사이클당 0.143%를 보고했다.\n- 양자 우위 논쟁: 무작위 회로 샘플링(RCS)은 2019년 Sycamore 주장 이후 개선된 고전 시뮬레이션의 반박이 이어졌다. 구글은 Willow의 RCS를 5분 미만, Frontier 추정 10²⁵년으로 발표했으나 RCS 자체는 실용 문제가 아니다.\n- 암호 전환: Gidney(2025)는 0.1% 게이트 오류 가정에서 RSA-2048을 100만 개 미만 물리 큐비트로 1주 미만에 인수분해 가능하다고 추정했다. 모스카 부등식(데이터 보존 기간 + 전환 기간 > 양자 위협 도래 시간이면 이미 늦음)으로 판단하고, NIST IR 8547의 2030년 폐기 예고·2035년 금지 일정에 맞춘다.\n- 실무: 양자 하드웨어보다 먼저 닿는 영향은 PQC 전환(TLS 하이브리드 키 교환, 인증서·서명 크기 증가)이다. 클라우드 양자 서비스는 실험용이고, 상태벡터 시뮬레이터는 2ⁿ 메모리 때문에 GPU 메모리로 큐비트 수가 정해진다.\n\n> 기술사 포인트: \"양자 = 모든 경우 동시 계산\"이라는 오해를 피하고, 간섭·진폭 증폭(그로버, 이차)과 주기 찾기·QFT(쇼어, 초다항)를 구분해 쓴 뒤 BQP 위치와 암호 전환 일정으로 마무리한다.",
 "sum": "양자 알고리즘은 2ⁿ개 진폭의 간섭을 설계해 정답 확률을 키우며, 그로버는 비정렬 탐색에 최적인 이차 가속 O(√N), 쇼어는 주기 찾기와 QFT로 소인수분해·이산로그를 다항 시간에 푼다. NP-완전 문제에 지수 가속을 준다는 증거는 없고(BQP), 실용 규모에는 오류 정정된 논리 큐비트가 필요하다. 그래서 실무의 당면 과제는 양자 하드웨어가 아니라 2030·2035 일정에 맞춘 PQC 전환이다.",
 "essay": {
  "q": "양자 알고리즘에 대하여 가. 큐비트·중첩·얽힘과 게이트 모델 나. 그로버 탐색과 쇼어 소인수분해의 원리 및 복잡도 다. NISQ의 한계와 암호 체계 전환에 대한 견해",
  "intro": "양자 컴퓨팅은 진폭의 간섭을 이용해 특정 문제에서 고전 알고리즘보다 점근적으로 빠른 해법을 제공한다.",
  "body": [
   "큐비트 상태와 보른 규칙, 2ⁿ 진폭, 얽힘(벨 상태), H·CNOT·위상 게이트와 유니터리, 도이치-조사의 간섭 원리",
   "그로버: 오라클+확산, 2θ 회전, ⌊π/4·√N⌋ 반복, Ω(√N) 하한으로 최적, 대칭키 영향",
   "쇼어: 인수분해의 주기 찾기 환원, 모듈러 거듭제곱·QFT, 연분수 후처리, 다항 시간과 RSA·ECC 붕괴",
   "NISQ·오류 정정(표면 코드, 임계값, 논리 큐비트), 양자 우위 논쟁, BQP 위치, Gidney 2025 추정과 NIST 2030/2035 일정"
  ],
  "concl": "양자 컴퓨터의 실용화 시점은 불확실하지만 HNDL 위협 때문에 암호 전환은 지금 시작해야 하며, 과장과 무시 사이에서 근거 기반으로 판단해야 한다.",
  "kw": [
   "중첩",
   "얽힘",
   "간섭",
   "그로버",
   "쇼어",
   "QFT",
   "BQP",
   "오류 정정",
   "양자내성암호"
  ]
 },
 "rel": [
  "ap-crypto",
  "ap-computability",
  "ap-np"
 ]
}
);
