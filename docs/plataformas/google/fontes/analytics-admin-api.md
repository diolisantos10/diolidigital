---
titulo: "Google Analytics — Admin API (GA4): visão geral"
url: https://developers.google.com/analytics/devguides/config/admin/v1?hl=pt-br
capturado_em: 2026-12-30
hash: 373709eb0835a89c
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

O Google usa tecnologia de IA na tradução de conteúdos para seu idioma de preferência. As traduções com IA podem ter erros.
Envie comentários
Visão geral da API Admin do Google Analytics 
Nesta página
Introdução
Métodos disponíveis
Provisionamento de conta
Gerenciamento de contas
Gerenciamento das configurações de compartilhamento de dados pessoais
Exibir resumos da conta
Pesquisar eventos do histórico de alterações
Gerenciamento de propriedades

Resumo: este documento apresenta uma visão geral da versão 1.0 da API Admin do Google Analytics.

Essa API oferece recursos nos canais Alfa e Beta. Os produtos Alfa e Beta podem ter suporte limitado, e as mudanças neles podem não ser compatíveis com outras versões Alfa e Beta.

Alfa: os recursos estão em um estágio inicial de pré-lançamento. Embora tentemos notificar você sobre as próximas mudanças, é possível que ocorram alterações interruptivas antes do lançamento público da API.

Beta: não são esperadas alterações interruptivas nesse canal.

Para receber comunicados oficiais sobre a API Google Analytics, inscreva-se no grupo de notificações da API Google Analytics.

Introdução

A API Admin do Google Analytics permite o acesso programático aos dados de configuração do Google Analytics e é compatível apenas com as propriedades do Google Analytics. Saiba mais sobre as propriedades do Google Analytics.

Você pode usar a API Admin do Google Analytics para:

Provisionar novas contas.
Gerenciar contas.
Gerenciar as configurações de compartilhamento de dados.
Listar resumos da conta.
Pesquisar eventos do histórico de alterações.
Gerenciar propriedades.
Gerenciar subpropriedades.
Aceitar a coleta de dados do usuário.
Enviar pedidos de exclusão de usuários para uma propriedade (Alfa).
Gerenciar a configuração de retenção de dados de uma propriedade.
Gerenciar a configuração de indicadores do Google para uma propriedade (Alfa).
Gerenciar transmissões.
Gerenciar chaves secretas do Measurement Protocol.
Gerenciar o esquema de valor da conversão da SKAdNetwork (Alfa).
Gerar um snippet de tag do Google para fluxos de dados da Web (Alfa).
Gerenciar os eventos principais.
Gerenciar eventos de conversão (descontinuado).
Gerenciar regras de criação de eventos (Alfa)
Gerenciar regras de edição de eventos (Alfa)
Gerenciar dimensões personalizadas.
Gerenciar métricas personalizadas.
Gerenciar as vinculações entre as propriedades do Google Analytics e os projetos do Firebase.
Gerenciar vinculações entre propriedades do Google Analytics e contas do Google Ads.
Gerencie propostas de vinculação entre uma propriedade do Google Analytics e um anunciante do Display & Video 360 (Alfa).
Gerenciar vinculações entre uma propriedade do Google Analytics e um anunciante do Display & Video 360 (Alfa).
Gerenciar vinculações entre uma propriedade do Google Analytics e o Search Ads 360 (Alfa).
Gerenciar vinculações entre uma propriedade do Google Analytics e um projeto do BigQuery (Alfa).
Gerenciar permissões de usuário para uma hierarquia de contas e propriedades do Google Analytics (Alfa).
Gerar relatórios de acesso a dados.
Gerenciar públicos-alvo (Alfa).
Gerenciar conjuntos de dados expandidos (Alfa).
Gerenciar anotações de dados de relatórios (Alfa).
Métodos disponíveis

Confira os métodos disponíveis.

Provisionamento de conta
accounts.provisionAccountTicket

Esse método retorna o campo accountTicketId que precisa ser incluído no URL dos Termos de Serviço (TOS):

https://analytics.google.com/analytics/web/?provisioningSignup=false#/termsofservice/ACCOUNT_TICKET_ID

Depois que um usuário acessar o URL dos Termos de Serviço e aceitá-los, a criação de uma conta do Google Analytics será concluída. Consulte o exemplo de provisionamento de conta.

Gerenciamento de contas
accounts.delete
accounts.get
accounts.list
accounts.patch
Gerenciamento das configurações de compartilhamento de dados pessoais
accounts.getDataSharingSettings
Exibir resumos da conta
accountSummaries.list
Pesquisar eventos do histórico de alterações
accounts.searchChangeHistoryEvents
Gerenciamento de propriedades
properties.get
properties.patch
properties.delete
properties.list
properties.create
Gerenciamento de subpropriedades (Alfa)
properties.provisionSubproperty
Confirmação de coleta de dados do usuário
properties.acknowledgeUserDataCollection
Exclusão de usuário (Alfa)
properties.submitUserDeletion

Para detalhes sobre a aplicação de cotas e alternativas de exclusão em massa, consulte Limites de exclusão de usuários.

Gerenciamento de configurações de retenção de dados
properties.getDataRetentionSettings
properties.updateDataRetentionSettings
Gerenciamento de configurações dos Indicadores do Google (Alfa)
properties.getGoogleSignalsSettings
properties.updateGoogleSignalsSettings
Gerenciamento de fluxos de dados
properties.dataStreams.create
properties.dataStreams.get
properties.dataStreams.list
properties.dataStreams.patch
properties.dataStreams.delete
Gerenciamento de secrets do Measurement Protocol
properties.dataStreams.measurementProtocolSecrets.create
properties.dataStreams.measurementProtocolSecrets.get
properties.dataStreams.measurementProtocolSecrets.patch
properties.dataStreams.measurementProtocolSecrets.list
properties.dataStreams.measurementProtocolSecrets.delete
Gerenciamento do esquema de valor da conversão da SKAdNetwork (Alfa)
properties.dataStreams.sKAdNetworkConversionValueSchema.get
properties.dataStreams.sKAdNetworkConversionValueSchema.create
properties.dataStreams.sKAdNetworkConversionValueSchema.delete
properties.dataStreams.sKAdNetworkConversionValueSchema.update
properties.dataStreams.sKAdNetworkConversionValueSchema.list
Gerenciamento de eventos principais
properties.keyEvents.create
properties.keyEvents.get
properties.keyEvents.list
properties.keyEvents.delete
properties.keyEvents.patch
Gerenciamento de eventos de conversão
Descontinuado: use o recurso e os métodos KeyEvent.
properties.conversionEvents.create
properties.conversionEvents.get
properties.conversionEvents.list
properties.conversionEvents.delete
properties.conversionEvents.patch
Gerenciamento de regras de criação de eventos (Alfa)
properties.dataStreams.eventCreateRules.create
properties.dataStreams.eventCreateRules.get
properties.dataStreams.eventCreateRules.list
properties.dataStreams.eventCreateRules.delete
properties.dataStreams.eventCreateRules.patch
Gerenciamento de regras de edição de eventos (Alfa)
properties.dataStreams.eventEditRules.create
properties.dataStreams.eventEditRules.get
properties.dataStreams.eventEditRules.list
properties.dataStreams.eventEditRules.delete
properties.dataStreams.eventEditRules.patch
properties.dataStreams.eventEditRules.reorder
Gerenciamento de dimensões personalizadas
properties.customDimensions.create
properties.customDimensions.get
properties.customDimensions.list
properties.customDimensions.patch
properties.customDimensions.archive
Gerenciamento de métricas personalizadas
properties.customMetrics.create
properties.customMetrics.get
properties.customMetrics.list
properties.customMetrics.patch
properties.customMetrics.archive
Vinculação de projetos do Firebase
properties.firebaseLinks.create
properties.firebaseLinks.list
properties.firebaseLinks.delete
Vinculação de contas do Google Ads
properties.googleAdsLinks.create
properties.googleAdsLinks.list
properties.googleAdsLinks.patch
properties.googleAdsLinks.delete
Geração de tags do Google (Alfa)
properties.webDataStreams.getGlobalSiteTag
Propostas de vinculação entre uma propriedade do Google Analytics e um anunciante do Display & Video 360 (Alfa)
properties.displayVideo360AdvertiserLinkProposals.create
properties.displayVideo360AdvertiserLinkProposals.approve
properties.displayVideo360AdvertiserLinkProposals.cancel
properties.displayVideo360AdvertiserLinkProposals.list
properties.displayVideo360AdvertiserLinkProposals.get
properties.displayVideo360AdvertiserLinkProposals.delete
Vinculação de contas de anunciante do Display & Video 360 (Alfa)
properties.displayVideo360AdvertiserLinks.create
properties.displayVideo360AdvertiserLinks.get
properties.displayVideo360AdvertiserLinks.list
properties.displayVideo360AdvertiserLinks.delete
properties.displayVideo360AdvertiserLinks.patch
Vinculação de contas do Search Ads 360 (Alfa)
properties.searchAds360Links.create
properties.searchAds360Links.delete
properties.searchAds360Links.patch
properties.searchAds360Links.list
properties.searchAds360Links.get

Saiba mais sobre como configurar a integração entre o Search Ads 360 e o Analytics para uma propriedade do Google Analytics.

Vinculação de conta do BigQuery (Alfa)
properties.bigQueryLinks.create
properties.bigQueryLinks.delete
properties.bigQueryLinks.get
properties.bigQueryLinks.list
properties.bigQueryLinks.patch

Saiba como configurar o BigQuery Export para uma propriedade do Google Analytics.

Gestão de permissões do usuário (Alfa)
accounts.accessBindings.create
accounts.accessBindings.delete
accounts.accessBindings.patch
accounts.accessBindings.list
accounts.accessBindings.get
accounts.accessBindings.batchCreate
accounts.accessBindings.batchDelete
accounts.accessBindings.batchUpdate
accounts.accessBindings.batchGet
properties.accessBindings.create
properties.accessBindings.delete
properties.accessBindings.patch
properties.accessBindings.list
properties.accessBindings.get
properties.accessBindings.batchCreate
properties.accessBindings.batchDelete
properties.accessBindings.batchUpdate
properties.accessBindings.batchGet
Relatórios de acesso aos dados
properties.runAccessReport

Consulte o guia de relatórios de acesso a dados para mais informações sobre esse recurso.

Gerenciamento de públicos-alvo (Alfa)
properties.audiences.create
properties.audiences.archive
properties.audiences.patch
properties.audiences.list
properties.audiences.get

Saiba mais sobre os públicos-alvo no Google Analytics.

Gerenciamento de conjuntos de dados expandidos (Alfa)
properties.expandedDataSets.create
properties.expandedDataSets.delete
properties.expandedDataSets.patch
properties.expandedDataSets.list
properties.expandedDataSets.get

Saiba mais sobre os conjuntos de dados expandidos no Google Analytics 360.

Gerenciamento de anotações de dados do relatório (Alfa)
properties.reportingDataAnnotations.create
properties.reportingDataAnnotations.delete
properties.reportingDataAnnotations.get
properties.reportingDataAnnotations.list
properties.reportingDataAnnotations.patch

Saiba mais sobre as anotações para recursos do ReportingDataAnnotation no Google Analytics.

Isso foi útil?
Envie comentários

Nenhuma recomendação no momento.

Tente fazer login na sua Conta do Google.

Exceto em caso de indicação contrária, o conteúdo desta página é licenciado de acordo com a Licença de atribuição 4.0 do Creative Commons, e as amostras de código são licenciadas de acordo com a Licença Apache 2.0. Para mais detalhes, consulte as políticas do site do Google Developers. Java é uma marca registrada da Oracle e/ou afiliadas.

Última atualização 2026-12-11 UTC.