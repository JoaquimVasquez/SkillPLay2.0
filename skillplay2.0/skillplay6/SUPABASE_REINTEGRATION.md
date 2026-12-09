# Reintegração com um novo Supabase

1. Crie um projeto Supabase exclusivo para os testes fechados do SkillPlay.
2. No **SQL Editor**, execute o arquivo [supabase_schema.sql](./supabase_schema.sql).
3. Em **Project Settings → API**, copie a **Project URL** e a **anon public key**.
4. Informe esses dois valores aqui ou preencha o painel Pais → Administração do piloto → Configurar Supabase.
5. Use o botão **Salvar e testar conexão**. O app verifica as tabelas e as colunas necessárias antes de sincronizar.

O schema preparado é adequado somente para ambiente fechado e dados fictícios: ele concede acesso anônimo para que o protótipo funcione sem login. Antes de coletar dados reais, substitua essas políticas por autenticação e regras RLS por responsável/escola.

Nunca use a **service_role key** no aplicativo.
