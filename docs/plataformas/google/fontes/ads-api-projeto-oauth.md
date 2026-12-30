---
titulo: "Google Ads API — projeto do Cloud e credenciais OAuth"
url: https://developers.google.com/google-ads/api/docs/get-started/oauth-cloud-project?hl=pt-br
capturado_em: 2026-12-30
hash: e12237e9d03db89a
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Você cria com o Node.js? Para ajudar a definir o roteiro da biblioteca de cliente da API Google Ads, responda a uma pesquisa de 60 segundos no Discord. Responda à pesquisa → Não está no Discord? Participe da conversa aqui!
 O Google usa tecnologia de IA na tradução de conteúdos para seu idioma de preferência. As traduções com IA podem ter erros.
Envie comentários
Configurar um projeto do Console de APIs do Google 

A maneira de criar e configurar um projeto do Console de APIs do Google depende do cenário de autorização do OAuth 2.0 do seu aplicativo. Selecione um cenário de autorização para personalizar este guia.

Contas de serviço Autenticação do usuário

Você precisa de um projeto do Console de APIs do Google para criar credenciais do OAuth 2.0 e ativar a API Google Ads no seu app.

Essas credenciais autenticam e autorizam seu app ou os usuários do Google Ads nos servidores do Google e permitem gerar tokens OAuth para serem usados em chamadas para a API.

Selecione ou crie um projeto do Console de APIs do Google
Observação : se você já tiver um projeto do Console de APIs do Google com acesso à API e quiser usá-lo para criar credenciais, pule para Ativar a API Google Ads no seu projeto.

Para configurar um novo projeto, siga o guia para criar um projeto do Console de APIs do Google. Ativar o faturamento do projeto é opcional. Se o faturamento estiver ativado, selecione uma conta de faturamento para o novo projeto. Não há cobrança pelo uso da API Google Ads, mas os projetos na nuvem estão sujeitos aos limites de cota padrão.

Ative a API Google Ads no seu projeto.

Para ativar a API Google Ads no seu projeto, siga estas etapas:

Abra a biblioteca de APIs no Console de APIs do Google. Se solicitado, selecione seu projeto ou crie um novo. A biblioteca de APIs lista todas as APIs disponíveis agrupadas por família de produtos e popularidade.

Use a pesquisa para encontrar a API Google Ads se ela não estiver visível na lista.

Selecione a API Google Ads e clique no botão Ativar.

Ativar a API Google Ads

Solicitar acesso à API

Em seguida, acesse a página de visão geral da API Google Ads para verificar seu nível de acesso à API atual. Se o nível de acesso atual à API for Teste, abra a seção Fazer upgrade do nível de acesso. Siga as instruções para solicitar o nível de acesso Explorer.

Depois que você concluir sua inscrição, o Google vai analisá-la automaticamente e, na maioria dos casos, fazer upgrade para o acesso de explorador.

Crie uma conta de serviço e uma chave
Observação: se você já estiver usando outra API do Google e tiver criado uma conta de serviço e uma chave do OAuth 2.0, pule esta etapa e reutilize as credenciais atuais.

Crie credenciais para a conta de serviço. Faça o download da chave da conta de serviço no formato JSON e anote o ID da conta de serviço e o e-mail.

Anterior
Internos do OAuth 2.0
Avançar
Gerenciamento de credenciais
Isso foi útil?
Envie comentários

Nenhuma recomendação no momento.

Tente fazer login na sua Conta do Google.

Exceto em caso de indicação contrária, o conteúdo desta página é licenciado de acordo com a Licença de atribuição 4.0 do Creative Commons, e as amostras de código são licenciadas de acordo com a Licença Apache 2.0. Para mais detalhes, consulte as políticas do site do Google Developers. Java é uma marca registrada da Oracle e/ou afiliadas.

Última atualização 2026-12-03 UTC.