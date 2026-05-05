# AzSecHub Full Demo

Azərbaycan dilində cybersecurity community və learning platforması üçün Next.js demo.

## İşə salmaq

```bash
npm install
npm run dev
```

Sonra aç:

```text
http://localhost:3000
```

## Hazır imkanlar

- Azərbaycan dilində lab kataloqu
- Lab detail səhifəsi, ssenari, evidence, tapşırıqlar, hint və resurslar
- Flag submit, solved status və XP progress
- Search/filter ilə lab axtarışı
- Məqalə, mentor və community feed
- Admin paneldən content əlavə etmə və redaktə

## Admin panel

```text
http://localhost:3000/admin
```

Demo login:

```text
Email: admin@azsechub.az
Şifrə: admin123
```

## Qeyd

Bu MVP backend olmadan işləyir. Admin paneldə əlavə edilən məlumatlar və lab progress brauzerin localStorage yaddaşında saxlanılır. Production üçün PostgreSQL/Supabase, real auth, role-based admin panel və server-side flag validation əlavə etmək lazımdır.
