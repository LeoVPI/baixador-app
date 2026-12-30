# Baixador — página de downloads

Página estática independente para hospedar em GitHub Pages. Não altera os projetos Android V1.8.1 e Windows V2.9.1.

## Prévia
Abra `index.html` no navegador ou rode `python -m http.server 8000` nesta pasta.

## Publicar (GitHub Pages)
1. Crie um repositório exclusivo, por exemplo `baixador-app`. Decida a visibilidade da página antes de publicar. Use uma conta/repositório que você administra.
2. Adicione os arquivos desta pasta **na raiz** do repositório (inclua `.nojekyll`), sem adicionar chaves, arquivos de usuário, código-fonte dos aplicativos ou a versão Windows completa.
3. Em Settings → Pages, selecione Deploy from a branch → main → / (root). Salve e aguarde o endereço informado pelo GitHub.
4. Os APKs e o auxiliar já estão na pasta downloads. Não hospede o executável Windows diretamente no Git: é maior que 100 MB. Abra Releases → Draft a new release, escolha a tag `windows-v2.9.1` e anexe **Baixador-V2.9.1.exe** extraído do ZIP original.
5. Antes da publicação, revise os requisitos de redistribuição e avisos/licenças das ferramentas incluídas no executável. Não inclua a chave de assinatura privada. Publique a Release apenas quando estiver pronta.
6. Copie do GitHub o endereço real da Release e o link do arquivo publicado. Preencha `windowsReleaseUrl` e `windowsDownloadUrl` em `assets/releases.js`. Enquanto estiverem vazios, o site mostra "Download em preparação" em vez de um link inválido.
7. Em releases futuras, atualize os arquivos de download, os nomes de versão, o README e os checksums.

## Arquivos
- `index.html` — página responsiva em português.
- `assets/` — logo aprovada, estilos, comportamento e configuração de release.
- `downloads/` — APK principal, APK paralelo, auxiliar da integração Wi-Fi e SHA-256.
- `tools/` — script de verificação do pacote antes de publicar.

A versão Android é uma compilação de desenvolvimento; o teste no dispositivo está pendente. A versão Windows é preservada. A página não afirma que existe uma Release que ainda não foi criada.
