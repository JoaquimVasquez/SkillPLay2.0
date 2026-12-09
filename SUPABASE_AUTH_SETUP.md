# Contas de responsáveis

1. No Supabase, habilite **Authentication → Providers → Email**.
2. Defina a URL do aplicativo em **Authentication → URL Configuration** quando houver hospedagem pública.
3. Para este piloto local, a entrada por conta já está disponível em **Pais → Conta**.
4. Quando encerrar o modo de testes anônimo, execute `supabase_auth_migration.sql` no SQL Editor.

Essa migração remove as políticas anônimas e permite que cada conta autenticada veja somente os perfis infantis associados a ela. Não a execute sobre dados existentes sem antes definir o proprietário de cada perfil.
