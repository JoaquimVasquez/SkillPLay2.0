# SkillPlay

Protótipo funcional de aprendizagem socioemocional bilíngue para crianças em adaptação escolar no Brasil.

## Preparação local

```bash
npm install
cp .env.example .env.local
```

Preencha `.env.local` com as credenciais públicas do seu projeto Supabase. Esse arquivo é ignorado pelo Git e não deve ser enviado ao repositório.

## Desenvolvimento

```bash
npm install
npm run dev
```

Use `npm run lint` para validar os tipos e `npm run build` para gerar a versão web de produção.

O aplicativo funciona localmente por padrão. A sincronização em nuvem é opcional e requer as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em um arquivo `.env.local`, além de um projeto Supabase configurado com políticas de acesso seguras.

## Android

Após gerar o build web, sincronize os assets com Capacitor:

```bash
npm run build
npx cap sync android
```

Abra a pasta `android` no Android Studio para gerar uma versão instalável. Arquivos de build, configurações locais do SDK e chaves de assinatura são ignorados pelo Git.
