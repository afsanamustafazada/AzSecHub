export type ArticleSection = {
  title: string;
  body: string;
};

export type Article = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  level: string;
  createdAt: string;
  sourceUrl?: string;
  readTime?: string;
  tags?: string[];
  summaryPoints?: string[];
  sections?: ArticleSection[];
};

export type Mentor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string;
  price: string;
  contact: string;
  avatar: string;
};

export type MentorApplication = {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string;
  experience: string;
  price: string;
  contact: string;
  linkedin: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
};

export type LabTask = {
  id: string;
  title: string;
  body: string;
};

export type Lab = {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | string;
  category: string;
  description: string;
  flag: string;
  points: number;
  estimatedTime?: string;
  tags?: string[];
  tools?: string[];
  objectives?: string[];
  scenario?: string;
  evidence?: string;
  tasks?: LabTask[];
  hints?: string[];
  resources?: string[];
  author?: string;
  status?: 'Live' | 'Draft' | 'Coming soon' | string;
};

export type Post = {
  id: string;
  title: string;
  type: 'Xəbər' | 'Elan' | 'Post' | 'Event';
  body: string;
  author: string;
  createdAt: string;
  sourceUrl?: string;
  sourceName?: string;
  category?: string;
  location?: string;
  tags?: string[];
};

export type SolvedLab = {
  labId: string;
  solvedAt: string;
  points: number;
};

export const seedArticles: Article[] = [
  {
    id: 'sql-injection-sevda-khidirova',
    title: 'SQL Injection: giriş, risklər və manual test məntiqi',
    category: 'Web Security',
    excerpt:
      'Sevda Khidirovanın Medium məqaləsi əsasında SQL, SQL Injection, UNION yanaşması və lab üzərində etik praktika üçün dizayn edilmiş oxu kartı.',
    content:
      'Bu məqalə SQL Injection mövzusuna giriş verir: SQL-in nə üçün lazım olduğunu, zəif sorğu quruluşunun necə istismar oluna bildiyini, manual testdə error-based və UNION əsaslı düşüncəni izah edir. Mənbə məqalədə OWASP Broken Web Applications/DVWA tipli lab mühitlərində işləmək, database adı və versiyasını tapmaq, sütun sayını müəyyənləşdirmək və nəticələri etik çərçivədə analiz etmək vurğulanır.',
    author: 'Sevda Khidirova',
    level: 'Beginner',
    createdAt: '2023-09-14',
    sourceUrl: 'https://medium.com/@sevda_kh/sql-injection-4e959849f59d',
    readTime: '7 dəq',
    tags: ['SQLi', 'OWASP', 'Web Security', 'Manual Testing'],
    summaryPoints: [
      'SQL verilənlər bazası ilə işləmək üçün sorğu dilidir və CRUD əməliyyatlarının əsasını təşkil edir.',
      'SQL Injection zəif input handling nəticəsində sorğuya müdaxilə etməyə imkan verən web security boşluğudur.',
      'Manual testdə xəta mesajları, sütun sayı və UNION sorğuları hücum səthini anlamaq üçün istifadə olunur.',
      'Bütün praktika yalnız icazəli lab mühitlərində aparılmalıdır.',
    ],
    sections: [
      {
        title: 'Mövzunun ideyası',
        body:
          'SQL Injection istifadəçi inputunun serverdə təhlükəsiz emal olunmadığı hallarda yaranır. Hücumçu sorğunun məntiqini dəyişdirə, başqa istifadəçilərin məlumatlarını görə və ya məlumat bazasında dəyişiklik edə bilər.',
      },
      {
        title: 'Lab yanaşması',
        body:
          'Məqalədə lab mühitinin ayrıca qurulması və real sistemlərdə icazəsiz yoxlama aparmamaq vurğulanır. Bu platformada həmin yanaşmanı saxlayıb mövzunu əvvəlcə oxu kartı, sonra ayrıca lab kimi işlətmək daha sağlamdır.',
      },
      {
        title: 'Manual test addımları',
        body:
          'Əvvəl inputa sadə sintaksis pozan simvollar verilir, xəta mesajları analiz olunur, sonra sütun sayı və UNION uyğunluğu düşünülür. Bu, sqlmap kimi alətlərdən əvvəl boşluğun məntiqini anlamağa kömək edir.',
      },
      {
        title: 'AzSecHub üçün tətbiq',
        body:
          'Bu məqalədən sonra ayrıca SQLi lab room əlavə etmək olar: login bypass, UNION column count, database fingerprinting və report yazımı mərhələləri ilə.',
      },
    ],
  },
  {
    id: 'a1',
    title: 'SOC Analyst olmaq üçün yol xəritəsi',
    category: 'Blue Team',
    excerpt: 'SIEM, log analizi, alert triage və incident response üçün başlanğıc plan.',
    content:
      'SOC Analyst olmaq üçün Linux, networking, log analizi, SIEM və incident response əsaslarını öyrənmək lazımdır. Bu məqalə 0-dan başlayanlar üçün mərhələli plan verir.',
    author: 'AzSecHub Team',
    level: 'Beginner',
    createdAt: '2026-05-04',
  },
  {
    id: 'a2',
    title: 'Bug bounty üçün ilk 10 mövzu',
    category: 'Web Security',
    excerpt: 'XSS, IDOR, SSRF, SQL injection və real report yazma qaydaları.',
    content:
      'Bug bounty yolunda əsas mövzular HTTP, authentication, authorization, input validation, IDOR, XSS, SSRF və SQL injection-dır.',
    author: 'Nihad M.',
    level: 'Intermediate',
    createdAt: '2026-05-04',
  },
  {
    id: 'a3',
    title: 'Linux komandaları: pentest üçün minimum baza',
    category: 'Linux',
    excerpt: 'Terminal, fayl icazələri, grep, find, curl və netcat ilə praktika.',
    content:
      'Linux bilikləri cybersecurity üçün vacibdir. cd, ls, chmod, grep, find, curl, nc və ssh komandalarını praktiki istifadə etməyi bacarmaq lazımdır.',
    author: 'Ləman A.',
    level: 'Beginner',
    createdAt: '2026-05-04',
  },
];

export const seedMentors: Mentor[] = [
  {
    id: 'm0',
    name: 'Rəşad Məmmədov',
    role: 'SOC və Detection Mentor',
    bio: 'Junior analitiklərə alert triage, log analizi, SIEM query yazımı və incident notes hazırlamağı praktiki tapşırıqlarla öyrədir.',
    skills: 'SOC, SIEM, Splunk, Detection Engineering, Incident Response',
    price: '40 AZN / saat',
    contact: 'reshad.mentor@example.com',
    avatar: 'RM',
  },
  {
    id: 'm1',
    name: 'Murad Əliyev',
    role: 'Pentest Mentor',
    bio: 'Web pentest, bug bounty və report yazımı üzrə mentorluq edir.',
    skills: 'Web Security, Burp Suite, OWASP Top 10',
    price: '30 AZN / saat',
    contact: 'murad@example.com',
    avatar: 'MA',
  },
  {
    id: 'm2',
    name: 'Aysel Həsənova',
    role: 'SOC Mentor',
    bio: 'SIEM, log analizi və incident response üzrə təcrübəli mütəxəssis.',
    skills: 'SIEM, Splunk, Detection Engineering',
    price: '25 AZN / saat',
    contact: 'aysel@example.com',
    avatar: 'AH',
  },
  {
    id: 'm3',
    name: 'Kamran Rzayev',
    role: 'Linux & DevSecOps Mentor',
    bio: 'Linux hardening, Docker security və CI/CD təhlükəsizliyi.',
    skills: 'Linux, Docker, Cloud Security',
    price: '35 AZN / saat',
    contact: 'kamran@example.com',
    avatar: 'KR',
  },
];

export const seedMentorApplications: MentorApplication[] = [
  {
    id: 'ma1',
    name: 'Nigar Abbasova',
    role: 'Web Security Mentor',
    bio:
      'Bug bounty və OWASP Top 10 üzrə başlanğıc səviyyədə mentorluq etmək istəyirəm. Fokusum tələbələrə report yazımı və Burp Suite workflow öyrətməkdir.',
    skills: 'OWASP Top 10, Burp Suite, XSS, IDOR, SQL Injection',
    experience: '3 il web security və 20+ private bug bounty report təcrübəsi',
    price: '35 AZN / saat',
    contact: 'nigar.security@example.com',
    linkedin: 'https://linkedin.com/in/nigar-security-demo',
    status: 'Pending',
    createdAt: '2026-05-05',
  },
];

export const seedLabs: Lab[] = [
  {
    id: 'http-header-analizi',
    title: 'HTTP Header Analizi',
    difficulty: 'Easy',
    category: 'Web',
    description: 'Response header-lərində çatışmayan təhlükəsizlik nəzarətlərini tap.',
    flag: 'AZSEC{missing_csp}',
    points: 100,
    estimatedTime: '15 dəq',
    tags: ['HTTP', 'OWASP', 'Headers'],
    tools: ['Browser DevTools', 'curl'],
    objectives: [
      'Security header-lərin məqsədini tanı',
      'Server məlumat sızmasını qiymətləndir',
      'Çatışmayan əsas header-i müəyyən et',
    ],
    scenario:
      'Kiçik e-commerce komandası yeni checkout səhifəsini yayına buraxıb. Səndən ilk passiv yoxlamanı aparmağı istəyirlər.',
    evidence: `HTTP/1.1 200 OK
Server: nginx/1.18.0
X-Powered-By: Express
Set-Cookie: session=demo; HttpOnly; Secure
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin`,
    tasks: [
      {
        id: 't1',
        title: 'Header siyahısını oxu',
        body: 'Hansı header-lərin təhlükəsizlik məqsədi daşıdığını və hansının çatışmadığını qeyd et.',
      },
      {
        id: 't2',
        title: 'Əsas boşluğu tap',
        body: 'XSS riskini azaltmaq üçün ən vacib çatışmayan browser policy header-in adını müəyyən et.',
      },
    ],
    hints: [
      'Bu header script-lərin hansı mənbələrdən yüklənə biləcəyini məhdudlaşdırır.',
      'Adı Content-Security ilə başlayır.',
    ],
    resources: ['OWASP Secure Headers Project', 'MDN: Content-Security-Policy'],
    author: 'AzSecHub Team',
    status: 'Live',
  },
  {
    id: 'bruteforce-log-triage',
    title: 'Loglardan Brute-force Tap',
    difficulty: 'Easy',
    category: 'SOC',
    description: 'Auth log-larında uğursuz giriş dalğasını və şübhəli IP-ni tap.',
    flag: 'AZSEC{185.23.41.9}',
    points: 120,
    estimatedTime: '20 dəq',
    tags: ['SOC', 'Logs', 'Detection'],
    tools: ['grep', 'SIEM query'],
    objectives: [
      'Uğursuz login pattern-lərini ayırd et',
      'Şübhəli IP-ni tap',
      'True positive qərarı ver',
    ],
    scenario:
      'SOC növbəsində SSH login alert-i düşüb. Komanda bu alert-in real hücum olub-olmadığını sürətli yoxlamaq istəyir.',
    evidence: `2026-05-04T09:10:02Z sshd[2210]: Failed password for admin from 185.23.41.9 port 51222
2026-05-04T09:10:05Z sshd[2210]: Failed password for root from 185.23.41.9 port 51225
2026-05-04T09:10:08Z sshd[2210]: Failed password for test from 185.23.41.9 port 51231
2026-05-04T09:10:34Z sshd[2234]: Accepted publickey for deploy from 10.10.4.12 port 49910
2026-05-04T09:11:01Z sshd[2241]: Failed password for admin from 185.23.41.9 port 51302`,
    tasks: [
      {
        id: 't1',
        title: 'Failed login-ləri qrupla',
        body: 'Eyni mənbədən gələn uğursuz cəhdləri say və normal deploy girişindən ayır.',
      },
      {
        id: 't2',
        title: 'Flag formatını qur',
        body: 'Şübhəli mənbə IP-ni AZSEC{ip} formatında submit et.',
      },
    ],
    hints: ['Accepted publickey hadisəsi normal daxili aktivlikdir.', 'Brute-force olan mənbə fərqli username-ləri yoxlayır.'],
    resources: ['Linux auth.log basics', 'MITRE ATT&CK: Brute Force'],
    author: 'AzSecHub SOC',
    status: 'Live',
  },
  {
    id: 'sade-idor-ssenarisi',
    title: 'Sadə IDOR Ssenarisi',
    difficulty: 'Medium',
    category: 'Web',
    description: 'User ID dəyişərək icazəsiz məlumat oxunması riskini analiz et.',
    flag: 'AZSEC{order_1027}',
    points: 220,
    estimatedTime: '25 dəq',
    tags: ['IDOR', 'Access Control', 'API'],
    tools: ['Browser', 'Burp Suite'],
    objectives: [
      'Object ID-lərin server tərəfdə yoxlanmasını anla',
      'Normal və icazəsiz request-ləri müqayisə et',
      'Təsirli report yazmaq üçün sübut topla',
    ],
    scenario:
      'Müştəri panelində istifadəçi yalnız öz sifarişlərini görməlidir. Amma API request-ində ardıcıl ID-lər istifadə olunur.',
    evidence: `GET /api/orders/1026
Cookie: session=user_45
Response: {"owner":"user_45","order":"1026","total":"18 AZN"}

GET /api/orders/1027
Cookie: session=user_45
Response: {"owner":"user_46","order":"1027","total":"240 AZN"}`,
    tasks: [
      {
        id: 't1',
        title: 'Authorization boşluğunu tap',
        body: 'Hansı request başqa istifadəçinin obyektini qaytarır?',
      },
      {
        id: 't2',
        title: 'Flag-i submit et',
        body: 'İcazəsiz oxunan order ID-ni AZSEC{order_id} formatında yaz.',
      },
    ],
    hints: ['Authentication var, amma object-level authorization yoxdur.', 'Başqa owner dəyəri olan response-a bax.'],
    resources: ['OWASP API Security Top 10: BOLA', 'OWASP Testing Guide: IDOR'],
    author: 'AzSecHub Team',
    status: 'Live',
  },
  {
    id: 'linux-permissions-basics',
    title: 'Linux File Permissions',
    difficulty: 'Easy',
    category: 'Linux',
    description: 'Fayl icazələrində riskli world-writable konfiqurasiyanı seç.',
    flag: 'AZSEC{world_writable_backup}',
    points: 90,
    estimatedTime: '15 dəq',
    tags: ['Linux', 'Hardening', 'Permissions'],
    tools: ['Terminal'],
    objectives: ['ls -l çıxışını oxu', 'Riskli icazəni tanı', 'Hardening tövsiyəsi ver'],
    scenario:
      'Dev server auditində bir neçə backup və config faylı tapılıb. Hansı fayl hamı tərəfindən dəyişdirilə bilər?',
    evidence: `-rw-r--r-- 1 root root  420 May  4 app.conf
-rw------- 1 root root 1024 May  4 db.env
-rw-rw-rw- 1 root root 4096 May  4 backup.sql
drwxr-xr-x 2 root root 4096 May  4 scripts`,
    tasks: [
      {
        id: 't1',
        title: 'Permission bit-ləri oxu',
        body: 'Owner, group və others üçün yazma icazələrini ayır.',
      },
      {
        id: 't2',
        title: 'Riskli faylı tap',
        body: 'World-writable olan backup faylın riskini flag formatında yaz.',
      },
    ],
    hints: ['others üçün write biti son üç simvolda görünür.', 'rw-rw-rw- ən geniş icazədir.'],
    resources: ['chmod basics', 'Linux file permission model'],
    author: 'AzSecHub Team',
    status: 'Live',
  },
  {
    id: 'dns-exfil-pcap',
    title: 'DNS Exfiltration İzləri',
    difficulty: 'Medium',
    category: 'Forensics',
    description: 'DNS sorğularında məlumat sızması pattern-ini müəyyən et.',
    flag: 'AZSEC{exfil-dns}',
    points: 260,
    estimatedTime: '30 dəq',
    tags: ['DNS', 'Forensics', 'PCAP'],
    tools: ['Wireshark', 'tshark'],
    objectives: ['Normal DNS sorğularını ayır', 'Uzun subdomain pattern-lərini tap', 'Exfiltration indikatorunu təsdiqlə'],
    scenario:
      'Endpoint-dən çıxan trafikdə qəribə DNS aktivliyi müşahidə olunub. PCAP xülasəsində anomaliyanı tapmalısan.',
    evidence: `10:14:01 query A api.azsechub.az
10:14:09 query A cdn.azsechub.az
10:14:12 query TXT dG9rZW49YWJjMTIz.part1.drop.example
10:14:13 query TXT c2Vzc2lvbj03ODkw.part2.drop.example
10:14:15 query A update.microsoft.com`,
    tasks: [
      {
        id: 't1',
        title: 'Anomal subdomain-ləri seç',
        body: 'Base64 kimi görünən uzun label-ləri normal domain-lərdən ayır.',
      },
      {
        id: 't2',
        title: 'Taktikanı adlandır',
        body: 'Hadisənin qısa adını AZSEC{...} formatında submit et.',
      },
    ],
    hints: ['TXT sorğuları və hissələrə bölünmüş uzun label-lər diqqət çəkir.', 'Məlumat DNS üzərindən xaricə çıxarılır.'],
    resources: ['MITRE ATT&CK: Exfiltration Over Alternative Protocol', 'Wireshark DNS filters'],
    author: 'AzSecHub Forensics',
    status: 'Live',
  },
  {
    id: 'jwt-config-risk',
    title: 'JWT Konfiqurasiya Səhvi',
    difficulty: 'Medium',
    category: 'Web',
    description: 'JWT header və claim-lərdə riskli konfiqurasiyanı qiymətləndir.',
    flag: 'AZSEC{alg_none_risk}',
    points: 240,
    estimatedTime: '25 dəq',
    tags: ['JWT', 'Auth', 'API'],
    tools: ['jwt.io', 'Burp Suite'],
    objectives: ['JWT strukturunu oxu', 'Header risklərini tanı', 'Server-side verification ehtiyacını izah et'],
    scenario:
      'API gateway yeni JWT auth əlavə edib. Token nümunəsində təhlükəli bir konfiqurasiya görünür.',
    evidence: `Header: {"typ":"JWT","alg":"none"}
Payload: {"sub":"user_18","role":"user","iat":1777898400}
Signature: empty`,
    tasks: [
      {
        id: 't1',
        title: 'JWT header-i analiz et',
        body: 'İmzalama alqoritminin təhlükəli dəyərini tap.',
      },
      {
        id: 't2',
        title: 'Risk adını submit et',
        body: 'Tapdığın risk üçün AZSEC{alg_none_risk} formatında flag-i yaz.',
      },
    ],
    hints: ['JWT imzasız qəbul edilirsə, claim dəyişdirilməsi mümkün ola bilər.', 'Problem header-dəki alg dəyərindədir.'],
    resources: ['OWASP JWT Cheat Sheet', 'PortSwigger JWT vulnerabilities'],
    author: 'AzSecHub Team',
    status: 'Live',
  },
  {
    id: 'nmap-service-review',
    title: 'Nmap Nəticəsini Oxu',
    difficulty: 'Easy',
    category: 'Pentest',
    description: 'Scan nəticəsində riskli açıq servisi və köhnə versiyanı seç.',
    flag: 'AZSEC{ssh_outdated}',
    points: 110,
    estimatedTime: '15 dəq',
    tags: ['Nmap', 'Recon', 'Services'],
    tools: ['nmap'],
    objectives: ['Port/service mapping oxu', 'Version banner riskini seç', 'Prioritetləşdirmə apar'],
    scenario:
      'Daxili test mühitində bir host üçün ilkin nmap nəticəsi alınıb. İlk yoxlanmalı servis hansıdır?',
    evidence: `22/tcp open  ssh     OpenSSH 7.2p2 Ubuntu 4ubuntu2.10
80/tcp open  http    nginx 1.24.0
443/tcp open https   nginx 1.24.0
9100/tcp filtered jetdirect`,
    tasks: [
      {
        id: 't1',
        title: 'Açıq servisləri siyahıla',
        body: 'Port, servis və versiya məlumatını cədvəl kimi düşün.',
      },
      {
        id: 't2',
        title: 'Riskli banner-i seç',
        body: 'Köhnə görünən SSH versiyasını AZSEC{ssh_outdated} kimi submit et.',
      },
    ],
    hints: ['Ubuntu 16.04 dövrünə aid SSH banner-i müasir sistemlər üçün risk siqnalıdır.'],
    resources: ['Nmap service/version detection', 'OpenSSH release notes'],
    author: 'AzSecHub Pentest',
    status: 'Live',
  },
  {
    id: 'soc-alert-priority',
    title: 'SOC Alert Prioritization',
    difficulty: 'Medium',
    category: 'SOC',
    description: 'Alert-lər içində real incident ehtimalı ən yüksək olanı seç.',
    flag: 'AZSEC{true_positive}',
    points: 210,
    estimatedTime: '25 dəq',
    tags: ['SOC', 'Triage', 'Detection'],
    tools: ['SIEM', 'EDR'],
    objectives: ['Context ilə alert prioritetləşdir', 'False positive ehtimalını azalt', 'Eskalasiyaya qərar ver'],
    scenario:
      'Bir saat ərzində üç alert gəlib. Növbə səndədir və ilk eskalasiya olunacaq hadisəni seçməlisən.',
    evidence: `A1: User changed password after self-service reset from corporate IP
A2: PowerShell encoded command launched by WINWORD.EXE on finance laptop
A3: Port scan from approved vulnerability scanner subnet`,
    tasks: [
      {
        id: 't1',
        title: 'Context-i qiymətləndir',
        body: 'Hansı alert normal biznes axınına daha az oxşayır?',
      },
      {
        id: 't2',
        title: 'Qərarı flag kimi ver',
        body: 'Ən yüksək prioritet üçün AZSEC{true_positive} submit et.',
      },
    ],
    hints: ['Office prosesindən encoded PowerShell çox vaxt makro və ya phishing zəncirinə işarə edir.'],
    resources: ['MITRE ATT&CK: Command and Scripting Interpreter', 'SOC triage checklist'],
    author: 'AzSecHub SOC',
    status: 'Live',
  },
  {
    id: 'public-cloud-bucket',
    title: 'Public Cloud Bucket',
    difficulty: 'Easy',
    category: 'Cloud',
    description: 'Cloud storage policy nümunəsində public access riskini tap.',
    flag: 'AZSEC{public_bucket}',
    points: 130,
    estimatedTime: '20 dəq',
    tags: ['Cloud', 'Storage', 'Misconfiguration'],
    tools: ['Cloud console', 'Policy review'],
    objectives: ['Policy principal dəyərini oxu', 'Public access indikatorunu seç', 'Remediation addımlarını düşün'],
    scenario:
      'Startup statik faylları cloud bucket-də saxlayır. Security review zamanı policy nümunəsi təqdim olunub.',
    evidence: `{
  "Effect": "Allow",
  "Principal": "*",
  "Action": ["storage:GetObject"],
  "Resource": "arn:cloud:storage:::azsec-demo/*"
}`,
    tasks: [
      {
        id: 't1',
        title: 'Policy-ni oxu',
        body: 'Principal dəyərinin kimlərə icazə verdiyini müəyyən et.',
      },
      {
        id: 't2',
        title: 'Risk adını submit et',
        body: 'Riskin qısa adını AZSEC{public_bucket} formatında yaz.',
      },
    ],
    hints: ['Principal "*" hər kəs deməkdir.', 'Public read access çox vaxt data leak-ə səbəb olur.'],
    resources: ['Cloud storage public access prevention', 'Least privilege basics'],
    author: 'AzSecHub Cloud',
    status: 'Live',
  },
  {
    id: 'password-policy-review',
    title: 'Password Policy Review',
    difficulty: 'Easy',
    category: 'GRC',
    description: 'Şirkət qaydasında ən ciddi account takeover riskini seç.',
    flag: 'AZSEC{mfa_required}',
    points: 80,
    estimatedTime: '10 dəq',
    tags: ['GRC', 'Policy', 'Identity'],
    tools: ['Checklist'],
    objectives: ['Identity control-ları prioritetləşdir', 'MFA rolunu izah et', 'Policy gap tap'],
    scenario:
      'Kiçik şirkətin access policy-si yenilənir. Səndən minimum təhlükəsizlik boşluğunu tapmağı istəyirlər.',
    evidence: `Current policy:
- Minimum password length: 10
- Password rotation: 180 days
- Admin panel: username + password only
- VPN: MFA enabled
- Helpdesk reset: manager approval required`,
    tasks: [
      {
        id: 't1',
        title: 'Ən kritik boşluğu seç',
        body: 'Admin panel üçün hansı əlavə nəzarət tələb olunmalıdır?',
      },
      {
        id: 't2',
        title: 'Flag-i submit et',
        body: 'Əsas tövsiyəni AZSEC{mfa_required} formatında yaz.',
      },
    ],
    hints: ['Admin panel hesabları yüksək imtiyazlıdır.', 'Yalnız şifrə ATO riskinə qarşı zəif qalır.'],
    resources: ['NIST Digital Identity Guidelines', 'CIS Controls: Account Management'],
    author: 'AzSecHub GRC',
    status: 'Live',
  },
];

export const seedPosts: Post[] = [
  {
    id: 'busy-it-sistem-administratoru-nettech',
    title: 'IT Sistem Administratoru - NetTech',
    type: 'Elan',
    body:
      'Busy.az vakansiya nümunəsi: Microsoft ekosistemi, Office 365, Active Directory, Intune, Entra ID, remote support və istifadəçi girişlərinin idarə olunması üzrə sistem administratoru rolu.',
    author: 'Busy.az',
    createdAt: '2026-04-20',
    sourceUrl: 'https://busy.az/vacancy/180093/it-sistem-administratoru',
    sourceName: 'Busy.az',
    category: 'Vakansiya',
    location: 'Bakı',
    tags: ['System Administrator', 'Microsoft 365', 'Active Directory', 'Intune'],
  },
  {
    id: 'bizimyol-news-586350',
    title: 'Bizimyol.info xəbər nümunəsi',
    type: 'Xəbər',
    body:
      'Bizimyol.info linki əsasında community feed üçün xəbər kartı. Bu nümunədə mənbə keçidi saxlanılır və redaksiya panelindən başlıq, xülasə və kateqoriya sonradan dəqiqləşdirilə bilər.',
    author: 'Bizimyol.info',
    createdAt: '2026-05-05',
    sourceUrl: 'https://www.bizimyol.info/az/news/586350.html',
    sourceName: 'Bizimyol.info',
    category: 'Xəbər',
    tags: ['Xəbər', 'Azərbaycan', 'Community'],
  },
  {
    id: 'p1',
    title: 'AzSecHub beta versiyası açıldı',
    type: 'Xəbər',
    body: 'Azərbaycan dilində cybersecurity öyrənmə və community platformasının demo versiyası hazırdır.',
    author: 'Admin',
    createdAt: '2026-05-04',
  },
  {
    id: 'p2',
    title: 'Junior SOC Analyst vakansiyası',
    type: 'Elan',
    body: 'Bakı üzrə junior SOC analyst vakansiyası üçün CV qəbul olunur. SIEM və networking bilikləri üstünlükdür.',
    author: 'Cyber Jobs AZ',
    createdAt: '2026-05-04',
  },
  {
    id: 'p3',
    title: 'Həftəlik mini CTF',
    type: 'Event',
    body: 'Bu həftə web security mövzusunda mini CTF keçiriləcək. Qaliblərə badge veriləcək.',
    author: 'Community',
    createdAt: '2026-05-04',
  },
];

export const keys = {
  articles: 'azsechub_articles',
  mentors: 'azsechub_mentors',
  mentorApplications: 'azsechub_mentor_applications',
  labs: 'azsechub_labs',
  posts: 'azsechub_posts',
  solvedLabs: 'azsechub_solved_labs',
  dataVersion: 'azsechub_data_version',
};

const seedVersion = '2026-05-05-content-v3';
const legacyDemoLabIds = new Set(['l1', 'l2', 'l3']);

export function getData<T>(key: string, seed: T[]): T[] {
  if (typeof window === 'undefined') return seed;
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(seed));
    if (shouldMergeSeed(key)) localStorage.setItem(versionKey(key), seedVersion);
    return seed;
  }
  try {
    const parsed = JSON.parse(raw);
    if (shouldMergeSeed(key) && localStorage.getItem(versionKey(key)) !== seedVersion) {
      const existing = Array.isArray(parsed) ? parsed : [];
      const seedIds = new Set((seed as unknown[]).filter(hasId).map((item) => item.id));
      const customLabs = existing.filter(
        (item) => hasId(item) && !isLegacySeed(key, item.id) && !seedIds.has(item.id),
      );
      const next = [...seed, ...customLabs] as T[];
      localStorage.setItem(key, JSON.stringify(next));
      localStorage.setItem(versionKey(key), seedVersion);
      return next;
    }
    return parsed;
  } catch {
    return seed;
  }
}

export function setData<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function uid(prefix: string) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function normalizeLab(lab: Lab): Lab {
  return {
    ...lab,
    estimatedTime: lab.estimatedTime || '20 dəq',
    tags: lab.tags?.length ? lab.tags : [lab.category],
    tools: lab.tools?.length ? lab.tools : ['Browser'],
    objectives: lab.objectives?.length ? lab.objectives : [lab.description],
    scenario: lab.scenario || lab.description,
    evidence: lab.evidence || '',
    tasks: lab.tasks?.length
      ? lab.tasks
      : [{ id: `${lab.id}-task-1`, title: 'Analiz et', body: lab.description }],
    hints: lab.hints || [],
    resources: lab.resources || [],
    author: lab.author || 'AzSecHub Team',
    status: lab.status || 'Live',
  };
}

export function getSolvedLabs(): SolvedLab[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(keys.solvedLabs);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function isLabSolved(labId: string) {
  return getSolvedLabs().some((item) => item.labId === labId);
}

export function markLabSolved(lab: Lab) {
  const solved = getSolvedLabs();
  if (solved.some((item) => item.labId === lab.id)) return solved;
  const next = [{ labId: lab.id, solvedAt: new Date().toISOString(), points: lab.points }, ...solved];
  setData(keys.solvedLabs, next);
  return next;
}

export function getTotalXp(solvedLabs: SolvedLab[]) {
  return solvedLabs.reduce((total, item) => total + Number(item.points || 0), 0);
}

function hasId(value: unknown): value is { id: string } {
  return Boolean(value && typeof value === 'object' && 'id' in value && typeof (value as { id?: unknown }).id === 'string');
}

function shouldMergeSeed(key: string) {
  return [keys.articles, keys.mentors, keys.mentorApplications, keys.labs, keys.posts].includes(key);
}

function isLegacySeed(key: string, id: string) {
  return key === keys.labs && legacyDemoLabIds.has(id);
}

function versionKey(key: string) {
  return `${keys.dataVersion}:${key}`;
}
