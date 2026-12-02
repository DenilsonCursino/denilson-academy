# Denilson Academy — V0.1.5
Protótipo PWA multidisciplinar, público (sem login), com tema claro/escuro e melhorias visuais no módulo **Dispositivos de rede**.

## O que foi melhorado nesta versão
- Inclusão de figuras didáticas próprias diretamente nas aulas:
  - endereço MAC;
  - domínio de colisão (hub × switch);
  - domínio de broadcast.
- Explicações reforçadas com blocos visuais e estrutura mais pedagógica.
- Ampliação das atividades: cada aula do módulo agora possui múltiplas questões com feedback.
- Atualização do cache offline para incluir as novas imagens.

## Testar no Windows
1. Extraia o ZIP em uma pasta.
2. Para visualizar rapidamente, abra o arquivo `index.html` no navegador.
3. Para testar instalação PWA e cache offline, abra o terminal na pasta e execute:
   `py -m http.server 8000`
4. Acesse `http://localhost:8000` no Chrome ou Edge.
5. Use o botão **Instalar** (quando disponível) ou o menu do navegador.

## Observações
- Os vídeos continuam apontando para o Google Drive.
- O conteúdo-base desta fase foi organizado principalmente a partir de `Redes_I_V5.pdf`.
- O progresso do aluno é salvo apenas no navegador local.
- Esta versão não possui backend nem autenticação.

## V0.1.3
- 30 questões: três de múltipla escolha e duas V/F por aula.
- Seis figuras distintas; novos diagramas SVG sobre gateway, aprendizagem MAC e DMZ.
- Capas ilustrativas (não são frames dos vídeos) e navegação anterior/próxima.
- Preparado para hospedagem estática na raiz ou em subdiretório. Para GitHub Pages, publique a raiz do repositório e preserve os caminhos relativos. Inclui `.nojekyll`.
- Verificações estáticas realizadas; teste real de navegador bloqueado pelo ambiente. Validar em Chrome/Edge, inclusive instalação e offline, antes de distribuir aos estudantes.

## V0.1.3
Laboratórios animados de cinco hosts e firewall; três novos diagramas SVG e quatro questões adicionais. Animações SVG/JavaScript locais, sem vídeos externos adicionais.

## V0.1.5
Dois modos de simulação: Ethernet isolado e ARP + dados. Cache ARP por host, aprendizagem MAC na entrada de cada quadro e histórico de solicitações, respostas e dados. Sem expiração ou respostas de aplicação.
