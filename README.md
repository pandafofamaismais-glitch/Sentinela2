# Projeto Sentinela (versão corrigida)

## Como executar no Windows

1. Instale o Node.js LTS, se ainda não estiver instalado.
2. Extraia esta pasta.
3. Abra o terminal dentro da pasta `projeto sentinela FINAL`.
4. Execute `npm install`.
5. Execute `node backend/server.js`.
6. Abra `http://localhost:3000` no navegador.

O servidor cria o usuário administrador inicial se ainda não existir:
- Usuário: `admin`
- Senha: `123`

Troque essa senha antes de qualquer uso real. Este projeto é demonstrativo/escolar e não deve ser usado com dados reais de pacientes sem revisão de segurança.

## Correções realizadas
- Corrigidos os caminhos dos arquivos CSS para corresponder à configuração do Express.
- Corrigida a rota `/atendimento`, que era chamada pelo front-end, mas não existia no back-end.
- Mantidos o restante da estrutura e os arquivos do projeto, sem incluir `node_modules` no ZIP. As dependências são instaladas com `npm install`.
