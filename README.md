# Baixador — página de downloads

Página de apresentação para Android e Windows. [Acesse o site](https://leovpi.github.io/baixador-app/).

Os projetos dos aplicativos permanecem independentes; este repositório contém apenas a página e os arquivos de distribuição selecionados.

## Versões
- **Android V1.8.1:** APK principal e de teste paralelo, compilação de desenvolvimento. A instalação no aparelho ainda precisa de validação.
- **Windows V2.9.1:** [Release de avaliação](https://github.com/LeoVPI/baixador-app/releases/tag/windows-v2.9.1). Executável original x64, requer .NET Desktop Runtime 9. SHA-256 verificado na Release.
- **Integração Wi-Fi:** auxiliar independente, requer Python 3 no PC. Use apenas em redes confiáveis.

## Publicação e manutenção
O GitHub Pages usa a branch `main`, pasta raiz. Para alterar o site, modifique `index.html` e `assets/`. O Windows é distribuído como ativo da Release, pois o executável é maior que o limite de arquivos comuns no GitHub. Para uma nova versão, atualize os nomes e números na página, os links de release e os checksums. Não publique chaves privadas, configurações pessoais ou código-fonte dos aplicativos sem autorização.

Os aplicativos devem ser utilizados somente para conteúdo próprio ou autorizado. A distribuição Windows utiliza ferramentas de terceiros; consulte as fontes e avisos das respectivas ferramentas e revise requisitos de redistribuição antes de novas versões.

## Estrutura
- `assets/` — logo aprovada, estilos, comportamento e configuração de release.
- `downloads/` — APKs, auxiliar Wi-Fi e SHA-256.
- `index.html` — página responsiva em português.

Abra o index.html no navegador ou sirva a pasta com `python -m http.server 8000`.
