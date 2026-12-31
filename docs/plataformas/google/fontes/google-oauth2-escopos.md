---
titulo: "Google Identity — lista de escopos OAuth 2.0 das APIs"
url: https://developers.google.com/identity/protocols/oauth2/scopes?hl=pt-br
capturado_em: 2026-12-31
hash: 94b92e356d46e006
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

O Google usa tecnologia de IA na tradução de conteúdos para seu idioma de preferência. As traduções com IA podem ter erros.
Escopos do OAuth 2.0 para APIs do Google 
Nesta página
API Access Approval, v1
API Access Context Manager, v1
API Ad Exchange Buyer II, v2beta1
API Address Validation, v1
SDK Admin API, v1

Este documento lista os escopos do OAuth 2.0 que talvez seja necessário solicitar para acessar as APIs do Google, dependendo do nível de acesso necessário. Os escopos sensíveis exigem análise do Google e têm um indicador sensível na página de configuração da tela de permissão OAuth do console do Google Cloud. Muitos escopos se sobrepõem. Por isso, é melhor usar um que não seja sensível. Para informações sobre os requisitos de escopo de cada método, consulte a documentação da API individual.

Se o aplicativo público usar escopos que permitem acesso a determinados dados do usuário, ele precisará concluir um processo de verificação. Se a mensagem app não verificado aparecer na tela ao testar o aplicativo, envie uma solicitação de verificação para remover essa mensagem. Saiba mais sobre apps não verificados e encontre respostas para perguntas frequentes sobre a verificação de apps na Central de Ajuda.
API Access Approval, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Access Context Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Ad Exchange Buyer II, v2beta1
Escopo	Descrição
https://www.googleapis.com/auth/adexchange.buyer	Gerencie a configuração da sua conta de comprador do Ad Exchange
API Address Validation, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
SDK Admin API, v1
Escopo	Descrição
https://www.googleapis.com/auth/admin.reports.audit.readonly	Visualizar relatórios de auditoria sobre seu domínio do Google Workspace
https://www.googleapis.com/auth/admin.reports.usage.readonly	Visualizar relatórios de uso do seu domínio do Google Workspace
SDK Admin API, v1
Escopo	Descrição
https://www.googleapis.com/auth/admin.datatransfer	Ver e gerenciar transferências de dados entre os usuários de sua organização
https://www.googleapis.com/auth/admin.datatransfer.readonly	Ver transferências de dados entre os usuários de sua organização
SDK Admin API, v1
Escopo	Descrição
https://www.googleapis.com/auth/admin.chrome.printers	Ver, adicionar, editar e excluir permanentemente as impressoras que sua organização pode usar com o Chrome
https://www.googleapis.com/auth/admin.chrome.printers.readonly	Ver as impressoras que sua organização pode usar com o Chrome
https://www.googleapis.com/auth/admin.directory.customer	Ver e gerenciar informações relacionadas aos clientes
https://www.googleapis.com/auth/admin.directory.customer.readonly	Ver informações relacionadas aos clientes
https://www.googleapis.com/auth/admin.directory.device.chromeos	Ver e gerenciar metadados dos seus dispositivos ChromeOS
https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly	Ver metadados dos seus dispositivos ChromeOS
https://www.googleapis.com/auth/admin.directory.device.mobile	Visualize e gerencie os metadados de seus dispositivos móveis
https://www.googleapis.com/auth/admin.directory.device.mobile.action	Gerencie seus dispositivos móveis pela execução de tarefas administrativas
https://www.googleapis.com/auth/admin.directory.device.mobile.readonly	Visualize os metadados de seus dispositivos móveis
https://www.googleapis.com/auth/admin.directory.domain	Visualize e gerencie o provisionamento de domínios para seus clientes
https://www.googleapis.com/auth/admin.directory.domain.readonly	Visualize os domínios relacionados a seus clientes
https://www.googleapis.com/auth/admin.directory.group	Visualize e gerencie o provisionamento de grupos em seu domínio
https://www.googleapis.com/auth/admin.directory.group.member	Visualize e gerencie assinaturas de grupos em seu domínio
https://www.googleapis.com/auth/admin.directory.group.member.readonly	Visualize assinaturas de grupos em seu domínio
https://www.googleapis.com/auth/admin.directory.group.readonly	Visualize grupos em seu domínio
https://www.googleapis.com/auth/admin.directory.orgunit	Visualize e gerencie organizações de seu domínio
https://www.googleapis.com/auth/admin.directory.orgunit.readonly	Visualize organizações de seu domínio
https://www.googleapis.com/auth/admin.directory.resource.calendar	Visualize e gerencie o provisionamento de recursos da agenda em seu domínio
https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly	Visualize recursos de agenda no seu domínio
https://www.googleapis.com/auth/admin.directory.rolemanagement	Gerenciar funções de administrador delegado para seu domínio
https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly	Ver funções de administrador delegado para seu domínio
https://www.googleapis.com/auth/admin.directory.user	Visualize e gerencie o provisionamento de usuários em seu domínio
https://www.googleapis.com/auth/admin.directory.user.alias	Ver e gerenciar aliases de usuários em seu domínio
https://www.googleapis.com/auth/admin.directory.user.alias.readonly	Ver aliases de usuários em seu domínio
https://www.googleapis.com/auth/admin.directory.user.readonly	Ver informações sobre os usuários no seu domínio
https://www.googleapis.com/auth/admin.directory.user.security	Gerencie as permissões de acesso aos dados para os usuários em seu domínio
https://www.googleapis.com/auth/admin.directory.userschema	Visualize e gerencie o provisionamento de esquemas do usuário em seu domínio
https://www.googleapis.com/auth/admin.directory.userschema.readonly	Visualize esquemas do usuário em seu domínio
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API AdMob, v1
Escopo	Descrição
https://www.googleapis.com/auth/admob.readonly	Ver seus dados da AdMob
https://www.googleapis.com/auth/admob.report	Ver seus dados da AdMob
API AdSense Management, v2
Escopo	Descrição
https://www.googleapis.com/auth/adsense	Visualize e gerencie os dados do Google AdSense
https://www.googleapis.com/auth/adsense.readonly	Visualize seus dados do Google AdSense
API AdSense Platform, v1
Escopo	Descrição
https://www.googleapis.com/auth/adsense	Visualize e gerencie os dados do Google AdSense
https://www.googleapis.com/auth/adsense.readonly	Visualize seus dados do Google AdSense
API de Notificações consultivas, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Agent Registry, v1alpha
Escopo	Descrição
https://www.googleapis.com/auth/agentregistry.read-only	Acessar seus dados do Google Cloud Agent Registry e o e-mail da sua Conta do Google
https://www.googleapis.com/auth/agentregistry.read-write	Acessar, editar, configurar e excluir seus dados de migração do Google Cloud Agent Registry e ver o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e ver o endereço de e-mail da sua Conta do Google.
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API AI Platform Training & Prediction, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Air Quality, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API AlloyDB, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Analytics Hub, v1
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
Android Management API, v1
Escopo	Descrição
https://www.googleapis.com/auth/androidmanagement	Gerencie dispositivos e aplicativos Android para seus clientes
API Gateway API, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API do hub de APIs, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API chaves de API, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Management, v1alpha
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Apigee, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Apigee Registry, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Admin do App Engine, v1
Escopo	Descrição
https://www.googleapis.com/auth/appengine.admin	Ver e gerenciar seus aplicativos implementados no Google App Engine
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API App Hub, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Application Integration, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Apps Script, v1
Escopo	Descrição
https://mail.google.com/	Ler, escrever, enviar e excluir permanentemente todos os seus e-mails do Gmail
https://www.google.com/calendar/feeds	Ver, editar, compartilhar e excluir permanentemente todas as agendas a que você tem acesso pelo Google Agenda
https://www.google.com/m8/feeds	Ver, editar, fazer o download e excluir permanentemente seus contatos
https://www.googleapis.com/auth/admin.directory.group	Visualize e gerencie o provisionamento de grupos em seu domínio
https://www.googleapis.com/auth/admin.directory.user	Visualize e gerencie o provisionamento de usuários em seu domínio
https://www.googleapis.com/auth/documents	Ver, editar, criar e excluir todos os seus documentos do Documentos Google
https://www.googleapis.com/auth/drive	Ver, editar, criar e excluir todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/forms	Visualize e gerencie seus formulários no Google Drive
https://www.googleapis.com/auth/forms.currentonly	Ver e gerenciar formulários nos quais este aplicativo foi instalado
https://www.googleapis.com/auth/groups	Visualize e gerencie seus grupos do Google
https://www.googleapis.com/auth/script.deployments	Crie e atualize as implantações do Google Apps Script
https://www.googleapis.com/auth/script.deployments.readonly	Veja as implantações do Google Apps Script
https://www.googleapis.com/auth/script.metrics	Veja as métricas do projeto do Google Apps Script
https://www.googleapis.com/auth/script.processes	Veja os processos do Google Apps Script
https://www.googleapis.com/auth/script.projects	Crie e atualize projetos do Google Apps Script
https://www.googleapis.com/auth/script.projects.readonly	Veja projetos do Google Apps Script
https://www.googleapis.com/auth/spreadsheets	Ver, editar, criar e excluir todas as suas planilhas do Planilhas Google
https://www.googleapis.com/auth/userinfo.email	Ver o endereço de e-mail principal da sua Conta do Google
API Artifact Registry, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Assured Workloads, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Authorized Buyers Marketplace, v1
Escopo	Descrição
https://www.googleapis.com/auth/authorized-buyers-marketplace	Veja, crie, edite e exclua suas entidades do Marketplace do Authorized Buyers.
API do serviço de Backup e DR, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Backup para GKE, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API da Solução Bare Metal, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Batch, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google.
API BeyondCorp, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API BigLake, v1
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API BigQuery, v2
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/bigquery.insertdata	Inserir dados no Google BigQuery
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/devstorage.full_control	Gerenciar seus dados e permissões no Cloud Storage e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/devstorage.read_only	Visualize seus dados no Armazenamento em nuvem do Google
https://www.googleapis.com/auth/devstorage.read_write	Gerenciar seus dados no Cloud Storage and conferir o endereço de e-mail da sua Conta do Google
API BigQuery Connection, v1
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API BigQuery Data Policy, v2
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API BigQuery Data Transfer, v1
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API BigQuery Reservation, v1
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API de autorização binária, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Blockchain Node Engine, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API do Blogger, v3
Escopo	Descrição
https://www.googleapis.com/auth/blogger	Gerencie sua conta do Blogger
https://www.googleapis.com/auth/blogger.readonly	Ver sua conta do Blogger
API Books, v1
Escopo	Descrição
https://www.googleapis.com/auth/books	Gerenciar seus livros
API Calendar, v3
Escopo	Descrição
https://www.googleapis.com/auth/calendar	Ver, editar, compartilhar e excluir permanentemente todas as agendas a que você tem acesso pelo Google Agenda
https://www.googleapis.com/auth/calendar.acls	Ver e mudar as permissões de compartilhamento das suas agendas do Google
https://www.googleapis.com/auth/calendar.acls.readonly	Ver as permissões de compartilhamento das suas agendas do Google
https://www.googleapis.com/auth/calendar.app.created	Gerar agendas secundárias do Google e ver, criar, alterar e excluir eventos nelas
https://www.googleapis.com/auth/calendar.calendarlist	Ver, adicionar e remover agendas do Google em que você se inscreveu
https://www.googleapis.com/auth/calendar.calendarlist.readonly	Ver a lista de agendas do Google em que você se inscreveu
https://www.googleapis.com/auth/calendar.calendars	Ver e mudar as propriedades de agendas do Google a que você tem acesso, além de criar agendas secundárias
https://www.googleapis.com/auth/calendar.calendars.readonly	Ver o título, descrição, fuso horário padrão e outras propriedades de agendas do Google a que você tem acesso
https://www.googleapis.com/auth/calendar.events	Ver e editar eventos em todas as suas agendas
https://www.googleapis.com/auth/calendar.events.freebusy	Ver a disponibilidade nas agendas do Google a que você tem acesso
https://www.googleapis.com/auth/calendar.events.owned	Ver, criar, alterar e excluir eventos nas suas agendas do Google
https://www.googleapis.com/auth/calendar.events.owned.readonly	Ver os eventos nas suas agendas do Google
https://www.googleapis.com/auth/calendar.events.public.readonly	Ver os eventos em agendas públicas
https://www.googleapis.com/auth/calendar.events.readonly	Ver eventos em todas as suas agendas
https://www.googleapis.com/auth/calendar.freebusy	Ver sua disponibilidade nas suas agendas
https://www.googleapis.com/auth/calendar.readonly	Ver qualquer agenda que você acesse pelo Google Agenda e fazer o download delas
https://www.googleapis.com/auth/calendar.settings.readonly	Ver suas configurações do Agenda
API Campaign Manager 360, v5
Escopo	Descrição
https://www.googleapis.com/auth/ddmconversions	Gerenciar conversões de Marketing Digital da DoubleClick
https://www.googleapis.com/auth/dfareporting	Visualize e gerencie relatórios do DoubleClick for Advertisers
https://www.googleapis.com/auth/dfatrafficking	Ver e gerenciar suas campanhas de anúncios gráficos do DoubleClick Campaign Manager (DCM)
API Certificate Authority, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Certificate Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Chrome Management, v1
Escopo	Descrição
https://www.googleapis.com/auth/chrome.management.appdetails.readonly	Ver informações detalhadas sobre apps instalados em navegadores e dispositivos Chrome gerenciados pela sua empresa
https://www.googleapis.com/auth/chrome.management.profiles	Consultar, editar, excluir e realizar outras ações necessárias nos perfis do navegador Chrome gerenciados pela sua organização
https://www.googleapis.com/auth/chrome.management.profiles.readonly	Conferir os perfis do navegador Chrome gerenciados pela sua organização
https://www.googleapis.com/auth/chrome.management.reports.readonly	Ver relatórios sobre dispositivos e navegadores Chrome gerenciados na sua organização
https://www.googleapis.com/auth/chrome.management.telemetry.readonly	Ver informações básicas de telemetria e de aparelhos coletadas de dispositivos ChromeOS ou usuários gerenciados na sua organização
API Chrome Policy, v1
Escopo	Descrição
https://www.googleapis.com/auth/chrome.management.policy	Ver, editar, criar ou excluir políticas aplicadas ao ChromeOS e aos navegadores Chrome gerenciados na sua organização
https://www.googleapis.com/auth/chrome.management.policy.readonly	Ver políticas aplicadas ao ChromeOS e navegadores Chrome gerenciados pela sua organização
API Chrome Verified Access, v2
Escopo	Descrição
https://www.googleapis.com/auth/verifiedaccess	Verificar as credenciais da sua empresa
API Chrome Web Store, v2
Escopo	Descrição
https://www.googleapis.com/auth/chromewebstore	Ver, editar, atualizar ou publicar as extensões, temas, apps e licenças a que você tem acesso na Chrome Web Store
https://www.googleapis.com/auth/chromewebstore.readonly	Ver e fazer o download das suas extensões e dos seus apps da Chrome Web Store, além de ver licenças a que você tem acesso
API Cloud Asset, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Bigtable Admin, v2
Escopo	Descrição
https://www.googleapis.com/auth/bigtable.admin	Administrar suas tabelas e clusters da Cloud Bigtable
https://www.googleapis.com/auth/bigtable.admin.cluster	Administrar seus clusters da Cloud Bigtable
https://www.googleapis.com/auth/bigtable.admin.instance	Administrar seus clusters da Cloud Bigtable
https://www.googleapis.com/auth/bigtable.admin.table	Administrar suas tabelas da Cloud Bigtable
https://www.googleapis.com/auth/cloud-bigtable.admin	Administrar suas tabelas e clusters da Cloud Bigtable
https://www.googleapis.com/auth/cloud-bigtable.admin.cluster	Administrar seus clusters da Cloud Bigtable
https://www.googleapis.com/auth/cloud-bigtable.admin.table	Administrar suas tabelas da Cloud Bigtable
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Billing, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-billing	Visualize e gerencie suas contas de faturamento do Google Cloud Platform
https://www.googleapis.com/auth/cloud-billing.readonly	Visualize suas contas de faturamento do Google Cloud Platform
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Billing Budget, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-billing	Visualize e gerencie suas contas de faturamento do Google Cloud Platform
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Build, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Channel, v1
Escopo	Descrição
https://www.googleapis.com/auth/apps.order	Gerenciar usuários no seu domínio
https://www.googleapis.com/auth/apps.reports.usage.readonly	Visualizar relatórios de uso do seu domínio do Google Workspace
API Cloud Commerce Partner Procurement, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google.
API Cloud Composer, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloudcomposer	Ver, editar, configurar e excluir seus dados do Google Cloud Composer, além de ver o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloudcomposer.readonly	Ver seus dados do Google Cloud Composer e o e-mail da sua Conta do Google
API Cloud Controls Partner, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Data Fusion, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Dataplex, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/dataplex.read-write	Acessar, editar, configurar e excluir seus dados do Google Cloud Dataplex e ver o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/dataplex.readonly	Ver seus dados do Google Cloud Dataplex e o e-mail da sua Conta do Google
API Cloud Dataproc, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/dataproc	Acessar, editar, configurar e excluir seus dados do Google Cloud Dataproc e consultar o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/dataproc.read-only	Acessar seus dados do Google Cloud Dataproc e o endereço de e-mail da sua Conta do Google
API Cloud Datastore, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/datastore	Visualize e gerencie seus dados do Google Cloud Datastore
API Cloud Deploy, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Deployment Manager V2, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/ndev.cloudman	Visualize e gerencie seus recursos de gerenciamento e as informações de status da implantação do Google Cloud Platform
https://www.googleapis.com/auth/ndev.cloudman.readonly	Visualize seus recursos de gerenciamento e as informações de status da implantação do Google Cloud Platform
API Cloud DNS, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/ndev.clouddns.readonly	Ver seus registros de DNS hospedados pelo DNS do Google Cloud
https://www.googleapis.com/auth/ndev.clouddns.readwrite	Ver e gerenciar seus registros de DNS hospedados pelo DNS do Google Cloud
API Cloud Document AI, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Domains, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Filestore, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Firestore, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/datastore	Visualize e gerencie seus dados do Google Cloud Datastore
API Cloud Functions, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Healthcare, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-healthcare	Ler, gravar e gerenciar dados sobre saúde
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Identity, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-identity.devices.lookup	Ver os detalhes do seu dispositivo
https://www.googleapis.com/auth/cloud-identity.groups	Ver, alterar, criar e excluir todos os grupos do Cloud Identity que você pode acessar, incluindo os membros de cada grupo
https://www.googleapis.com/auth/cloud-identity.groups.readonly	Ver todos os grupos do Cloud Identity que você pode acessar, incluindo os membros e os e-mails deles
https://www.googleapis.com/auth/cloud-identity.inboundsso	Confira e edite todos os perfis SSO de entrada e as respectivas atribuições a unidades organizacionais ou Grupos do Google na sua organização do Cloud Identity.
https://www.googleapis.com/auth/cloud-identity.inboundsso.readonly	Confira todos os perfis SSO de entrada e as respectivas atribuições a unidades organizacionais ou Grupos do Google na sua organização do Cloud Identity.
https://www.googleapis.com/auth/cloud-identity.policies	Acessar e editar as políticas na sua organização do Cloud Identity.
https://www.googleapis.com/auth/cloud-identity.policies.readonly	Acessar as políticas na sua organização do Cloud Identity.
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Identity-Aware Proxy, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud IDS, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Key Management Service (KMS), v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloudkms	Ver e gerenciar suas chaves e segredos armazenados no Cloud Key Management Service
API Cloud Location Finder, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Logging, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/logging.admin	Administrar dados de registros dos seus projetos
https://www.googleapis.com/auth/logging.read	Ver dados de registros dos seus projetos
https://www.googleapis.com/auth/logging.write	Enviar dados de registros dos seus projetos
API Cloud Memorystore for Memcached, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Monitoring, v3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/monitoring	Ver e gravar dados de monitoramento para todos os seus projetos na nuvem e de APIs do Google e de terceiros
https://www.googleapis.com/auth/monitoring.read	Ver dados de monitoramento de todos os projetos do Google Cloud e de terceiros
https://www.googleapis.com/auth/monitoring.write	Publicar dados de métricas nos seus projetos do Google Cloud
API Cloud Natural Language, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-language	Aplicar modelos de aprendizado de máquina para revelar a estrutura e o significado do texto
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Login do SO, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/compute	Visualize e gerencie seus recursos do Google Compute Engine
https://www.googleapis.com/auth/compute.readonly	Visualize seus recursos do Google Compute Engine
API Cloud Profiler, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/monitoring	Ver e gravar dados de monitoramento para todos os seus projetos na nuvem e de APIs do Google e de terceiros
https://www.googleapis.com/auth/monitoring.write	Publicar dados de métricas nos seus projetos do Google Cloud
API Cloud Pub/Sub, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/pubsub	Ver e gerenciar tópicos e inscrições Pub/Sub
API Cloud Resource Manager, v3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Run Admin, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/run	Acessar, editar, configurar e excluir seus dados do Google Cloud Run e consultar o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/run.readonly	Acessar seus dados do Google Cloud Run e o e-mail da sua Conta do Google
API Cloud Runtime Configuration, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloudruntimeconfig	Gerenciar a configuração de tempo de execução dos serviços do Google Cloud Platform
API Cloud Scheduler, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Search, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud_search	Indexar e veicular os dados da sua organização com o Cloud Search
https://www.googleapis.com/auth/cloud_search.debug	Indexar e veicular os dados da sua organização com o Cloud Search
https://www.googleapis.com/auth/cloud_search.indexing	Indexar e veicular os dados da sua organização com o Cloud Search
https://www.googleapis.com/auth/cloud_search.query	Pesquisar os dados da sua organização no índice do Cloud Search
https://www.googleapis.com/auth/cloud_search.settings	Indexar e veicular os dados da sua organização com o Cloud Search
https://www.googleapis.com/auth/cloud_search.settings.indexing	Indexar e veicular os dados da sua organização com o Cloud Search
https://www.googleapis.com/auth/cloud_search.settings.query	Indexar e veicular os dados da sua organização com o Cloud Search
https://www.googleapis.com/auth/cloud_search.stats	Indexar e veicular os dados da sua organização com o Cloud Search
https://www.googleapis.com/auth/cloud_search.stats.indexing	Indexar e veicular os dados da sua organização com o Cloud Search
API Cloud Shell, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Spanner, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/spanner.admin	Administer your Spanner databases
https://www.googleapis.com/auth/spanner.data	Veja, edite, configure e exclua seus dados do Google Cloud Spanner e visualize o endereço de e-mail da sua conta do Google.
API Cloud Speech-to-Text, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud SQL Admin, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/sqlservice.admin	Gerencie suas instâncias do Google SQL Service
API Cloud Storage para Firebase, v1beta
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
API Cloud Storage JSON, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Visualize e gerencie seus dados nos serviços do Google Cloud Platform
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud Plataform
https://www.googleapis.com/auth/devstorage.full_control	Gerencie seus dados e permissões no Armazenamento em nuvem do Google
https://www.googleapis.com/auth/devstorage.read_only	Visualize seus dados no Armazenamento em nuvem do Google
https://www.googleapis.com/auth/devstorage.read_write	Gerencie seus dados no Armazenamento em nuvem do Google
API Talent Solution, v4
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/jobs	Gerenciar ofertas de emprego
API Cloud Tasks, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Testing, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Text-to-Speech, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Tool Results, v1beta3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud TPU, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Trace, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/trace.append	Dados da Write Trace de um projeto ou aplicativo
API Cloud Translation, v3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-translation	Traduza textos de um idioma para outro usando o Google Tradutor
API Cloud Video Intelligence, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cloud Vision, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-vision	Aplicar modelos de aprendizado de máquina para compreender e rotular imagens
API Cloud Workstations, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Cluster Director, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google.
API Compute Engine, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/compute	Visualize e gerencie seus recursos do Google Compute Engine
https://www.googleapis.com/auth/compute.readonly	Visualize seus recursos do Google Compute Engine
https://www.googleapis.com/auth/devstorage.full_control	Gerenciar seus dados e permissões no Cloud Storage e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/devstorage.read_only	Visualize seus dados no Armazenamento em nuvem do Google
https://www.googleapis.com/auth/devstorage.read_write	Gerenciar seus dados no Cloud Storage and conferir o endereço de e-mail da sua Conta do Google
API Connectors, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Contact Center AI Insights, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Contact Center AI Platform, v1alpha1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Container Analysis, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Content for Shopping, v2.1
Escopo	Descrição
https://www.googleapis.com/auth/content	Gerencie suas listagens de produtos e contas do Google Shopping
API CSS, v1
Escopo	Descrição
https://www.googleapis.com/auth/content	Gerencie suas listagens de produtos e contas do Google Shopping
API Data Labeling, v1beta1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Data Lineage, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google.
API Data Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/datamanager	Ver, editar, criar, importar ou excluir seus dados de clientes no Google Ads, Google Marketing Platform (Campaign Manager 360, Search Ads 360, Display & Video 360) e Google Analytics
API Data Pipelines, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Data Portability, v1
Escopo	Descrição
https://www.googleapis.com/auth/dataportability.alerts.subscriptions	Mover uma cópia das assinaturas dos Alertas do Google que você criou
https://www.googleapis.com/auth/dataportability.chrome.autofill	Mover uma cópia das informações que você inseriu em formulários on-line usando o Chrome
https://www.googleapis.com/auth/dataportability.chrome.bookmarks	Mover uma cópia das páginas que você adicionou aos favoritos no Chrome
https://www.googleapis.com/auth/dataportability.chrome.dictionary	Mover uma cópia das palavras que você adicionou ao dicionário do Chrome
https://www.googleapis.com/auth/dataportability.chrome.extensions	Mover uma cópia das extensões que você instalou da Chrome Web Store
https://www.googleapis.com/auth/dataportability.chrome.history	Mover uma cópia dos sites que você acessou no Chrome
https://www.googleapis.com/auth/dataportability.chrome.reading_list	Mover uma cópia das páginas adicionadas à Lista de leitura no Chrome
https://www.googleapis.com/auth/dataportability.chrome.settings	Mover uma cópia das suas configurações do Chrome
https://www.googleapis.com/auth/dataportability.discover.follows	Mover uma cópia das pesquisas e dos sites que você segue, salvos pelo Discover
https://www.googleapis.com/auth/dataportability.discover.likes	Mover uma cópia de links para seus documentos marcados com "Gostei", salvos pelo Discover
https://www.googleapis.com/auth/dataportability.discover.not_interested	Mover uma cópia dos conteúdos que você marcou como "não tenho interesse", salvos pelo Discover
https://www.googleapis.com/auth/dataportability.maps.aliased_places	Mover uma cópia dos lugares que você marcou no Maps
https://www.googleapis.com/auth/dataportability.maps.commute_routes	Mover uma cópia das suas viagens fixadas no Maps
https://www.googleapis.com/auth/dataportability.maps.commute_settings	Mover uma cópia das suas configurações de deslocamento diário no Maps
https://www.googleapis.com/auth/dataportability.maps.ev_profile	Mover uma cópia do perfil do seu veículo elétrico no Maps
https://www.googleapis.com/auth/dataportability.maps.factual_contributions	Mover uma cópia das correções que você fez em lugares ou informações do mapa no Maps
https://www.googleapis.com/auth/dataportability.maps.offering_contributions	Mover uma cópia das suas atualizações de lugares no Maps
https://www.googleapis.com/auth/dataportability.maps.photos_videos	Mover uma cópia das fotos e dos vídeos que você postou no Maps
https://www.googleapis.com/auth/dataportability.maps.questions_answers	Mover uma cópia das perguntas e respostas que você postou no Maps
https://www.googleapis.com/auth/dataportability.maps.reviews	Mover uma cópia das suas avaliações e postagens no Maps
https://www.googleapis.com/auth/dataportability.maps.starred_places	Mover uma cópia da sua lista de lugares com estrela no Maps
https://www.googleapis.com/auth/dataportability.maps.vehicle_profile	Transfira uma cópia do perfil do seu veículo para o Maps.
https://www.googleapis.com/auth/dataportability.myactivity.maps	Mover uma cópia da sua atividade no Maps
https://www.googleapis.com/auth/dataportability.myactivity.myadcenter	Mover uma cópia da sua atividade na Minha central de anúncios
https://www.googleapis.com/auth/dataportability.myactivity.play	Mover uma cópia da sua atividade no Google Play
https://www.googleapis.com/auth/dataportability.myactivity.search	Mover uma cópia da sua atividade na Pesquisa Google
https://www.googleapis.com/auth/dataportability.myactivity.shopping	Mover uma cópia da sua atividade no Shopping
https://www.googleapis.com/auth/dataportability.myactivity.youtube	Mover uma cópia da sua atividade no YouTube
https://www.googleapis.com/auth/dataportability.mymaps.maps	Mover uma cópia dos mapas que você criou no My Maps
https://www.googleapis.com/auth/dataportability.nest.camera_event	Copiar dados de eventos da câmera Nest
https://www.googleapis.com/auth/dataportability.nest.camera_feature	Copiar dados de recursos da câmera Nest
https://www.googleapis.com/auth/dataportability.nest.camera_video	Copiar imagens da câmera Nest
https://www.googleapis.com/auth/dataportability.nest.store	Faça uma cópia das suas informações de faturamento e pagamento da Nest Store e do Nest Renew.
https://www.googleapis.com/auth/dataportability.nest.user	Copie as informações do seu usuário do Nest.
https://www.googleapis.com/auth/dataportability.order_reserve.purchases_reservations	Mover uma cópia da sua atividade de compra e reserva de alimentos
https://www.googleapis.com/auth/dataportability.play.devices	Mover uma cópia das informações dos seus dispositivos com a Google Play Store instalada
https://www.googleapis.com/auth/dataportability.play.grouping	Mover uma cópia das suas tags de agrupamento da Google Play Store criadas por desenvolvedores de apps
https://www.googleapis.com/auth/dataportability.play.installs	Mover uma cópia dos apps que você instalou usando a Google Play Store
https://www.googleapis.com/auth/dataportability.play.library	Mover uma cópia dos seus downloads da Google Play Store, incluindo livros, jogos e apps
https://www.googleapis.com/auth/dataportability.play.playpoints	Mover uma cópia das informações dos seus pontos na Google Play Store
https://www.googleapis.com/auth/dataportability.play.promotions	Mover uma cópia das informações das suas promoções na Google Play Store
https://www.googleapis.com/auth/dataportability.play.purchases	Mover uma cópia das suas compras na Google Play Store
https://www.googleapis.com/auth/dataportability.play.redemptions	Transfira uma cópia das suas atividades de resgate da Google Play Store.
https://www.googleapis.com/auth/dataportability.play.subscriptions	Mover uma cópia das suas assinaturas da Google Play Store
https://www.googleapis.com/auth/dataportability.play.usersettings	Mover uma cópia das suas configurações e preferências de usuário da Google Play Store
https://www.googleapis.com/auth/dataportability.saved.collections	Mover uma cópia dos links, imagens, lugares e coleções que você salvou ao usar os Serviços do Google
https://www.googleapis.com/auth/dataportability.search_ugc.comments	Transfira uma cópia dos seus comentários para a Pesquisa do Google.
https://www.googleapis.com/auth/dataportability.search_ugc.media.reviews_and_stars	Mover uma cópia das suas avaliações de mídia na Pesquisa Google
https://www.googleapis.com/auth/dataportability.search_ugc.media.streaming_video_providers	Mover uma cópia das preferências do provedor de streaming de vídeo informadas por você na Pesquisa Google e no Google TV
https://www.googleapis.com/auth/dataportability.search_ugc.media.thumbs	Mover uma cópia das suas marcações "Gostei" e "Não gostei" nas mídias da Pesquisa Google e do Google TV
https://www.googleapis.com/auth/dataportability.search_ugc.media.watched	Mover uma cópia das informações dos filmes e programas de TV que você marcou como assistidos na Pesquisa Google e no Google TV
https://www.googleapis.com/auth/dataportability.searchnotifications.settings	Mover uma cópia das suas configurações de notificação no app Pesquisa Google
https://www.googleapis.com/auth/dataportability.searchnotifications.subscriptions	Mover uma cópia das suas inscrições de notificação no app Pesquisa Google
https://www.googleapis.com/auth/dataportability.shopping.addresses	Mover uma cópia das suas informações de frete no Shopping
https://www.googleapis.com/auth/dataportability.shopping.reviews	Mover uma cópia das avaliações que você escreveu sobre produtos ou lojas on-line na Pesquisa Google
https://www.googleapis.com/auth/dataportability.streetview.imagery	Mover uma cópia das imagens e vídeos que você enviou ao Street View
https://www.googleapis.com/auth/dataportability.youtube.channel	Mover uma cópia das informações do seu canal do YouTube
https://www.googleapis.com/auth/dataportability.youtube.clips	Mover uma cópia dos metadados dos seus clipes do YouTube
https://www.googleapis.com/auth/dataportability.youtube.comments	Mover uma cópia dos seus comentários no YouTube
https://www.googleapis.com/auth/dataportability.youtube.conversations	Mover uma cópia de todas as suas mensagens do YouTube
https://www.googleapis.com/auth/dataportability.youtube.live_chat	Mover uma cópia das suas mensagens no chat ao vivo do YouTube
https://www.googleapis.com/auth/dataportability.youtube.music	Mover uma cópia das músicas enviadas e da biblioteca do YouTube Music
https://www.googleapis.com/auth/dataportability.youtube.playable	Mover uma cópia dos arquivos de progresso salvos da Sala de jogos do YouTube
https://www.googleapis.com/auth/dataportability.youtube.posts	Mover uma cópia das suas postagens no YouTube
https://www.googleapis.com/auth/dataportability.youtube.private_playlists	Mover uma cópia das suas playlists privadas do YouTube
https://www.googleapis.com/auth/dataportability.youtube.private_videos	Mover uma cópia dos seus vídeos privados do YouTube e das informações deles
https://www.googleapis.com/auth/dataportability.youtube.public_playlists	Mover uma cópia das suas playlists públicas do YouTube
https://www.googleapis.com/auth/dataportability.youtube.public_videos	Mover uma cópia dos seus vídeos públicos do YouTube e das informações deles
https://www.googleapis.com/auth/dataportability.youtube.shopping	Mover uma cópia das listas de desejos do YouTube Shopping e dos itens delas
https://www.googleapis.com/auth/dataportability.youtube.subscriptions	Mover uma cópia das suas inscrições de canais no YouTube, mesmo que sejam privadas
https://www.googleapis.com/auth/dataportability.youtube.unlisted_playlists	Mover uma cópia das suas playlists não listadas do YouTube
https://www.googleapis.com/auth/dataportability.youtube.unlisted_videos	Mover uma cópia dos seus vídeos não listados do YouTube e das informações deles
API Database Migration, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Dataflow, v1b3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/compute	Visualize e gerencie seus recursos do Google Compute Engine
API Dataform, v1
Escopo	Descrição
https://www.googleapis.com/auth/bigquery	Ver e gerenciar seus dados no Google BigQuery e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Metastore do Dataproc, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google.
API Datastream, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Developer Connect, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Dialogflow, v3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/dialogflow	Ver, gerenciar e consultar agentes do Dialogflow
API Discovery Engine, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud_search.query	Pesquisar os dados da sua organização no índice do Cloud Search
https://www.googleapis.com/auth/discoveryengine.assist.readwrite	Acessar seu histórico de conversas do Agentspace, incluindo arquivos enviados e visualizações e relatórios, e interaja com o assistente do Agentspace em seu nome.
https://www.googleapis.com/auth/discoveryengine.readwrite	Ver, editar, criar e excluir seus dados associados a qualquer produto da API Discovery Engine, como Agentspace, Vertex AI para Pesquisa ou NotebookLM Enterprise, incluindo dados de usuários finais e de administração ou configuração.
API Display & Video 360, v4
Escopo	Descrição
https://www.googleapis.com/auth/display-video	Criar, visualizar, editar e excluir permanentemente seus relatórios e entidades do Display & Video 360
https://www.googleapis.com/auth/display-video-mediaplanning	Criar, visualizar e editar entidades de campanhas do Display & Video 360 e ver as faturas
https://www.googleapis.com/auth/doubleclickbidmanager	Visualize e gerencie seus relatórios no DoubleClick Bid Manager
API Warehouse do Document AI, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API DoubleClick Bid Manager, v2
Escopo	Descrição
https://www.googleapis.com/auth/doubleclickbidmanager	Visualize e gerencie seus relatórios no DoubleClick Bid Manager
API Drive Activity, v2
Escopo	Descrição
https://www.googleapis.com/auth/drive.activity	Veja e adicione ao registro de atividades de arquivos no seu Google Drive
https://www.googleapis.com/auth/drive.activity.readonly	Veja o registro de atividades de arquivos no seu Google Drive
API Drive Labels, v2
Escopo	Descrição
https://www.googleapis.com/auth/drive.admin.labels	Ver, editar, criar e excluir todos os marcadores do Google Drive na sua organização, além de ver as políticas de administrador relacionadas a eles
https://www.googleapis.com/auth/drive.admin.labels.readonly	Ver todos os marcadores do Google Drive e as políticas de administrador relacionadas a eles na sua organização.
https://www.googleapis.com/auth/drive.labels	Ver, editar, criar e excluir seus marcadores do Google Drive
https://www.googleapis.com/auth/drive.labels.readonly	Ver seus marcadores do Google Drive
API Enterprise License Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/apps.licensing	Visualizar e gerenciar licenças do Google Workspace para seu domínio
API Error Reporting, v1beta1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Essential Contacts, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Eventarc, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Fact Check Tools, v1alpha1
Escopo	Descrição
https://www.googleapis.com/auth/factchecktools	Ler, criar, atualizar e excluir seus dados da ClaimReview.
API Firebase App Check, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
API Firebase App Distribution, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Firebase App Hosting, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Firebase Cloud Messaging, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/firebase.messaging	Envie mensagens e gerencie as assinaturas de mensagens dos seus aplicativos Firebase
API Firebase Cloud Messaging Data, v1beta1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Firebase Data Connect, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Firebase Dynamic Links, v1
Escopo	Descrição
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
API Firebase Hosting, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
API Firebase Management, v1beta1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
https://www.googleapis.com/auth/firebase.readonly	Ver os dados e as configurações da Firebase
API Firebase ML, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Firebase Realtime Database Management, v1beta
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
https://www.googleapis.com/auth/firebase.readonly	Ver os dados e as configurações da Firebase
API Firebase Rules, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
https://www.googleapis.com/auth/firebase.readonly	Ver os dados e as configurações da Firebase
Fitness API, v1
Escopo	Descrição
https://www.googleapis.com/auth/fitness.activity.read	Ver e armazenar dados sobre suas atividades físicas no Google Fit
https://www.googleapis.com/auth/fitness.activity.write	Adicionar dados sobre suas atividades físicas no Google Fit
https://www.googleapis.com/auth/fitness.blood_glucose.read	Ver informações sobre sua glicemia no Google Fit. Eu autorizo o Google a compartilhar informações sobre minha glicemia com este app.
https://www.googleapis.com/auth/fitness.blood_glucose.write	Adicionar informações sobre glicemia no Google Fit Autorizo o Google a usar informações sobre minha glicemia com este app.
https://www.googleapis.com/auth/fitness.blood_pressure.read	Ver informações sobre sua pressão arterial no Google Fit. Eu autorizo o Google a compartilhar informações sobre minha pressão arterial com este app.
https://www.googleapis.com/auth/fitness.blood_pressure.write	Adicionar informações sobre sua pressão arterial no Google Fit. Autorizo o Google a usar informações sobre minha pressão arterial com este app.
https://www.googleapis.com/auth/fitness.body.read	Ver informações sobre suas medidas corporais no Google Fit
https://www.googleapis.com/auth/fitness.body.write	Adicionar informações sobre suas medidas corporais ao Google Fit
https://www.googleapis.com/auth/fitness.body_temperature.read	Ver informações sobre sua temperatura corporal no Google Fit. Eu autorizo o Google a compartilhar informações sobre minha temperatura corporal com este app.
https://www.googleapis.com/auth/fitness.body_temperature.write	Adicionar informações sobre sua temperatura corporal no Google Fit. Autorizo o Google a usar informações sobre minha temperatura corporal com este app.
https://www.googleapis.com/auth/fitness.heart_rate.read	Ver dados sobre sua frequência cardíaca no Google Fit. Eu autorizo o Google a compartilhar informações sobre minha frequência cardíaca com esse aplicativo.
https://www.googleapis.com/auth/fitness.heart_rate.write	Adicionar dados sobre sua frequência cardíaca no Google Fit. Autorizo o Google a usar informações sobre minha frequência cardíaca com esse app.
https://www.googleapis.com/auth/fitness.location.read	Ver seus dados sobre a distância percorrida e a velocidade no Google Fit
https://www.googleapis.com/auth/fitness.location.write	Adicionar seus dados de local no Google Fit
https://www.googleapis.com/auth/fitness.nutrition.read	Ver informações sobre sua alimentação no Google Fit
https://www.googleapis.com/auth/fitness.nutrition.write	Adicionar informações sobre sua alimentação no Google Fit
https://www.googleapis.com/auth/fitness.oxygen_saturation.read	Ver informações sobre sua saturação de oxigênio no Google Fit. Eu autorizo o Google a compartilhar informações sobre minha saturação de oxigênio com este app.
https://www.googleapis.com/auth/fitness.oxygen_saturation.write	Adicionar informações sobre sua saturação de oxigênio no Google Fit. Autorizo o Google a usar informações sobre minha saturação de oxigênio com este app.
https://www.googleapis.com/auth/fitness.reproductive_health.read	Ver informações sobre sua saúde reprodutiva no Google Fit. Eu autorizo o Google a compartilhar informações sobre minha saúde reprodutiva com este app.
https://www.googleapis.com/auth/fitness.reproductive_health.write	Adicionar informações sobre sua saúde reprodutiva no Google Fit. Autorizo o Google a usar informações sobre minha saúde reprodutiva com este app.
https://www.googleapis.com/auth/fitness.sleep.read	Veja seus dados de sono no Google Fit. Autorizo o Google a compartilhar minhas informações de sono com este app.
https://www.googleapis.com/auth/fitness.sleep.write	Adicionar seus dados de sono no Google Fit. Autorizo o Google a usar minhas informações de sono com este app.
API Gemini Enterprise for Customer Experience, v1
Escopo	Descrição
https://www.googleapis.com/auth/ces	Criar, atualizar, excluir e gerenciar seus agentes de última geração
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API GKE Hub, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API GKE On-Prem, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Gmail, v1
Escopo	Descrição
https://mail.google.com/	Ler, escrever, enviar e excluir permanentemente todos os seus e-mails do Gmail
https://www.googleapis.com/auth/gmail.addons.current.action.compose	Gerenciar rascunhos e enviar e-mails quando você interagir com o complemento
https://www.googleapis.com/auth/gmail.addons.current.message.action	Ver suas mensagens de e-mail quando você interagir com o complemento
https://www.googleapis.com/auth/gmail.addons.current.message.metadata	Ver os metadados de mensagens de e-mail quando o complemento estiver em uso
https://www.googleapis.com/auth/gmail.addons.current.message.readonly	Ver suas mensagens de e-mail quando o complemento está sendo executado
https://www.googleapis.com/auth/gmail.compose	Gerenciar rascunhos e enviar e-mails
https://www.googleapis.com/auth/gmail.insert	Adicionar e-mails à caixa de e-mails do Gmail
https://www.googleapis.com/auth/gmail.labels	Ver e editar os marcadores do seu e-mail
https://www.googleapis.com/auth/gmail.metadata	Ver os metadados da mensagem de e-mail, como marcadores e cabeçalhos, mas não o corpo do e-mail
https://www.googleapis.com/auth/gmail.modify	Ler, redigir e enviar e-mails da sua conta do Gmail
https://www.googleapis.com/auth/gmail.readonly	Ver suas configurações e mensagens de e-mail
https://www.googleapis.com/auth/gmail.send	Enviar e-mail no seu nome
https://www.googleapis.com/auth/gmail.settings.basic	Ver, editar, criar ou mudar seus filtros e suas configurações de e-mail no Gmail
https://www.googleapis.com/auth/gmail.settings.sharing	Gerenciar todas as configurações confidenciais, inclusive quem pode gerenciar seu e-mail
API Gmail Postmaster Tools, v2
Escopo	Descrição
https://www.googleapis.com/auth/postmaster	Acessar métricas de tráfego de e-mail, gerenciar domínios e usuários de domínios registrados no Postmaster Tools
https://www.googleapis.com/auth/postmaster.domain	Visualize e gerencie os domínios que você registrou com as Ferramentas do Postmaster.
https://www.googleapis.com/auth/postmaster.traffic.readonly	Obtenha métricas de tráfego de e-mail para os domínios que você registrou com as Ferramentas para Postmasters.
API Admin do Google Analytics, v1beta
Escopo	Descrição
https://www.googleapis.com/auth/analytics.edit	Edita as entidades de gerenciamento do Google Analytics
https://www.googleapis.com/auth/analytics.readonly	Ver seus dados do Google Analytics e fazer o download deles
API Google Analytics, v3
Escopo	Descrição
https://www.googleapis.com/auth/analytics	Visualize e gerencie seus dados do Google Analytics
https://www.googleapis.com/auth/analytics.edit	Edita as entidades de gerenciamento do Google Analytics
https://www.googleapis.com/auth/analytics.manage.users	Gerencia usuários de contas do Google Analytics por endereço de e-mail
https://www.googleapis.com/auth/analytics.manage.users.readonly	Ver as permissões de usuário do Google Analytics
https://www.googleapis.com/auth/analytics.provision	Criar uma nova conta do Google Analytics juntamente com sua propriedade e visualização padrão
https://www.googleapis.com/auth/analytics.readonly	Visualize seus dados do Google Analytics
https://www.googleapis.com/auth/analytics.user.deletion	Gerenciar solicitações de exclusão de usuários do Google Analytics
API Google Analytics Data, v1beta
Escopo	Descrição
https://www.googleapis.com/auth/analytics	Visualize e gerencie seus dados do Google Analytics
https://www.googleapis.com/auth/analytics.readonly	Ver seus dados do Google Analytics e fazer o download deles
API Google Business Profile
Escopo	Descrição
https://www.googleapis.com/auth/business.manage	Gerenciar o Perfil da Empresa no Google
API Google Chat, v1
Escopo	Descrição
https://www.googleapis.com/auth/chat.admin.delete	Excluir conversas e espaços da sua organização e remover o acesso a arquivos associados no Google Chat
https://www.googleapis.com/auth/chat.admin.memberships	Acessar, adicionar, atualizar e remover participantes e gerentes em conversas da sua organização
https://www.googleapis.com/auth/chat.admin.memberships.readonly	Acessar os participantes e gerentes em conversas da sua organização
https://www.googleapis.com/auth/chat.admin.spaces	Conferir ou editar o nome de exibição, a descrição e outros metadados de todas as conversas da sua organização no Google Chat
https://www.googleapis.com/auth/chat.admin.spaces.readonly	Conferir o nome de exibição, a descrição e outros metadados de todas as conversas do Google Chat da sua organização
https://www.googleapis.com/auth/chat.app.delete	Os apps no Google Chat podem excluir por conta própria conversas e espaços e remover o acesso aos arquivos associados
https://www.googleapis.com/auth/chat.app.memberships	Os apps no Google Chat podem ver, adicionar, atualizar e remover participantes de conversas e espaços por conta própria
https://www.googleapis.com/auth/chat.app.memberships.readonly	Os apps no Google Chat podem acessar as listas de participantes de conversas e espaços
https://www.googleapis.com/auth/chat.app.messages.readonly	Os apps no Google Chat podem ver todas as mensagens, o conteúdo delas e as reações associadas a elas
https://www.googleapis.com/auth/chat.app.spaces	Os apps no Google Chat podem criar por conta própria conversas e espaços e conferir ou atualizar os metadados deles (incluindo as configurações do histórico e de acesso)
https://www.googleapis.com/auth/chat.app.spaces.create	Os apps no Google Chat podem criar conversas e espaços por conta própria
https://www.googleapis.com/auth/chat.app.spaces.readonly	Os apps no Google Chat podem acessar conversas, espaços e os metadados associados a esse tipo de comunicação (incluindo as configurações do histórico e de acesso)
https://www.googleapis.com/auth/chat.customemojis	Ver, criar e excluir emojis personalizados no Google Chat
https://www.googleapis.com/auth/chat.customemojis.readonly	Ver emojis personalizados no Google Chat
https://www.googleapis.com/auth/chat.delete	Excluir conversas e espaços e remover o acesso aos arquivos associados no Google Chat
https://www.googleapis.com/auth/chat.import	Importar espaços, mensagens e assinaturas para o Google Chat.
https://www.googleapis.com/auth/chat.memberships	Mostrar, adicionar, atualizar e remover participantes de conversas e espaços no Google Chat
https://www.googleapis.com/auth/chat.memberships.app	Adicionar e remover o app de conversas e espaços no Google Chat
https://www.googleapis.com/auth/chat.memberships.readonly	Ver os participantes nas conversas do Google Chat.
https://www.googleapis.com/auth/chat.messages	Ver, escrever, enviar, atualizar e excluir mensagens e o conteúdo delas, além de adicionar, ver e excluir reações a mensagens.
https://www.googleapis.com/auth/chat.messages.create	Escrever e enviar mensagens no Google Chat
https://www.googleapis.com/auth/chat.messages.reactions	Ver, adicionar e excluir reações a mensagens e o conteúdo dessas reações no Google Chat
https://www.googleapis.com/auth/chat.messages.reactions.create	Adicionar reações às mensagens no Google Chat
https://www.googleapis.com/auth/chat.messages.reactions.readonly	Ver reações a mensagens e o conteúdo dessas reações no Google Chat
https://www.googleapis.com/auth/chat.messages.readonly	Ver mensagens, o conteúdo delas e as reações a elas no Google Chat
https://www.googleapis.com/auth/chat.spaces	Criar conversas e espaços e conferir ou atualizar metadados (incluindo as configurações do histórico e de acesso) no Google Chat
https://www.googleapis.com/auth/chat.spaces.create	Criar conversas e espaços no Google Chat
https://www.googleapis.com/auth/chat.spaces.readonly	Mostrar o chat e os espaços no Google Chat
https://www.googleapis.com/auth/chat.users.readstate	Acessar e modificar o horário da última leitura de conversas do Google Chat
https://www.googleapis.com/auth/chat.users.readstate.readonly	Conferir o horário da leitura mais recente das conversas do Google Chat
https://www.googleapis.com/auth/chat.users.sections	Ver, criar, atualizar e excluir suas seções no Google Chat, além de mover e listar seus itens de seção no Google Chat
https://www.googleapis.com/auth/chat.users.sections.readonly	Ver suas seções e os itens delas no Google Chat
https://www.googleapis.com/auth/chat.users.spacesettings	Ler e atualizar as configurações do espaço
API Google Classroom, v1
Escopo	Descrição
https://www.googleapis.com/auth/classroom.addons.student	Ver e atualizar os próprios anexos nas postagens do Google Sala de Aula
https://www.googleapis.com/auth/classroom.addons.teacher	Ver, criar e atualizar os próprios anexos das postagens nas aulas ministradas por você no Google Sala de Aula
https://www.googleapis.com/auth/classroom.announcements	Ver e gerenciar avisos no Google Sala de Aula
https://www.googleapis.com/auth/classroom.announcements.readonly	Ver avisos no Google Sala de Aula
https://www.googleapis.com/auth/classroom.courses	Ver, editar, criar e excluir permanentemente suas turmas do Google Sala de Aula
https://www.googleapis.com/auth/classroom.courses.readonly	Ver suas turmas do Google Sala de Aula
https://www.googleapis.com/auth/classroom.coursework.me	Ver, criar e editar itens relacionados ao curso, incluindo atividades, perguntas e notas
https://www.googleapis.com/auth/classroom.coursework.me.readonly	Ver as tarefas e notas do curso no Sala de Aula
https://www.googleapis.com/auth/classroom.coursework.students	Gerencie as tarefas e notas dos alunos nos cursos do Google Sala ministrados por você e veja as tarefas e notas dos cursos que você administra
https://www.googleapis.com/auth/classroom.coursework.students.readonly	Ver as tarefas e notas dos alunos nos cursos do Google Sala de Aula ministrados por você
https://www.googleapis.com/auth/classroom.courseworkmaterials	Ver, editar e criar materiais de atividades no Google Sala de Aula
https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly	Ver todos os materiais de atividades das suas aulas do Google Sala de Aula
https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly	Ver os responsáveis do Google Sala de Aula
https://www.googleapis.com/auth/classroom.guardianlinks.students	Ver e gerenciar os responsáveis dos alunos nas suas aulas do Google Sala de Aula
https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly	Ver os responsáveis dos alunos nas suas aulas do Google Sala de Aula
https://www.googleapis.com/auth/classroom.profile.emails	Ver os endereços de e-mail das pessoas nas suas turmas
https://www.googleapis.com/auth/classroom.profile.photos	Ver as fotos do perfil das pessoas nas suas turmas
https://www.googleapis.com/auth/classroom.push-notifications	Receber notificações sobre os seus dados do Google Sala de Aula
https://www.googleapis.com/auth/classroom.rosters	Gerenciar as listas das suas turmas do Google Sala de Aula
https://www.googleapis.com/auth/classroom.rosters.readonly	Ver as listas das suas turmas do Google Sala de Aula
https://www.googleapis.com/auth/classroom.student-submissions.me.readonly	Ver as tarefas e notas do curso no Sala de Aula
https://www.googleapis.com/auth/classroom.student-submissions.students.readonly	Ver as tarefas e notas dos alunos nos cursos do Google Sala de Aula ministrados por você
https://www.googleapis.com/auth/classroom.topics	Ver, criar e editar tópicos no Google Sala de Aula
https://www.googleapis.com/auth/classroom.topics.readonly	Ver tópicos no Google Sala de Aula
API Data Catalog do Google Cloud, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API do Google Cloud Memorystore para Redis, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/redis.read-only	Acessar seus dados do Memorystore for Redis no Google Cloud e o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/redis.read-write	Acessar, editar, configurar e excluir seus dados do Memorystore for Redis no Google Cloud e consultar o endereço de e-mail da sua Conta do Google
API Google Cloud Support, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Google Docs, v1
Escopo	Descrição
https://www.googleapis.com/auth/documents	Ver, editar, criar e excluir todos os seus documentos do Documentos Google
https://www.googleapis.com/auth/documents.readonly	Ver todos os seus documentos do Documentos Google
https://www.googleapis.com/auth/drive	Ver, editar, criar e excluir todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.file	Ver, editar, criar e excluir somente os arquivos do Google Drive que você usa com este app
https://www.googleapis.com/auth/drive.readonly	Ver e baixar todos os seus arquivos do Google Drive
API Google Drive, v3
Escopo	Descrição
https://www.googleapis.com/auth/drive	Ver, editar, criar e excluir todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.appdata	Ver, criar e excluir os próprios dados de configuração no Google Drive
https://www.googleapis.com/auth/drive.apps.readonly	Ver e gerenciar seus aplicativos do Google Drive
https://www.googleapis.com/auth/drive.file	Ver, editar, criar e excluir somente os arquivos do Google Drive que você usa com este app
https://www.googleapis.com/auth/drive.meet.readonly	Acesse e baixe seus arquivos do Google Drive criados ou editados pelo Google Meet.
https://www.googleapis.com/auth/drive.metadata	Ver e gerenciar metadados dos arquivos no seu Google Drive
https://www.googleapis.com/auth/drive.metadata.readonly	Ver informações sobre seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.photos.readonly	Ver suas fotos, vídeos e álbuns no Google Fotos
https://www.googleapis.com/auth/drive.readonly	Ver e baixar todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.scripts	Alterar o comportamento de scripts do Google Apps Script
API Google Forms, v1
Escopo	Descrição
https://www.googleapis.com/auth/drive	Ver, editar, criar e excluir todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.file	Ver, editar, criar e excluir somente os arquivos do Google Drive que você usa com este app
https://www.googleapis.com/auth/drive.readonly	Ver e baixar todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/forms.body	Ver, editar, criar e excluir todos os seus formulários do Formulários Google
https://www.googleapis.com/auth/forms.body.readonly	Ver todos os seus formulários do Formulários Google
https://www.googleapis.com/auth/forms.responses.readonly	Ver todas as respostas dos seus formulários do Formulários Google
API Google Identity Toolkit, v3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Visualize e gerencie seus dados nos serviços do Google Cloud Platform
https://www.googleapis.com/auth/firebase	Ver e administrar os dados e as configurações da Firebase
API Google Keep, v1
Escopo	Descrição
https://www.googleapis.com/auth/keep	Ver, editar, criar e excluir permanentemente todos os seus dados do Google Keep
https://www.googleapis.com/auth/keep.readonly	Ver todos os seus dados do Google Keep
API Admin do Google Marketing Platform, v1alpha
Escopo	Descrição
https://www.googleapis.com/auth/marketingplatformadmin.analytics.read	Conferir os dados da conta do produto do Google Analytics na página inicial do GMP
https://www.googleapis.com/auth/marketingplatformadmin.analytics.update	Gerencie os dados da conta do produto do Google Analytics na página inicial do GMP.
API Google Meet, v2
Escopo	Descrição
https://www.googleapis.com/auth/meetings.space.created	Crie, edite e veja informações sobre as videoconferências do Google Meet criadas pelo app.
https://www.googleapis.com/auth/meetings.space.readonly	Conferir informações sobre suas videoconferências do Google Meet
https://www.googleapis.com/auth/meetings.space.settings	Edite e veja as configurações de todas as suas chamadas do Google Meet.
API Google OAuth2, v2
Escopo	Descrição
https://www.googleapis.com/auth/userinfo.email	Ver o endereço de e-mail principal da sua Conta do Google
https://www.googleapis.com/auth/userinfo.profile	Ver suas informações pessoais, inclusive aquelas que você disponibilizou publicamente
openid	Associar suas informações pessoais a você no Google
API Google Play Android Developer, v3
Escopo	Descrição
https://www.googleapis.com/auth/androidpublisher	Ver e gerenciar sua conta de desenvolvedor do Google Play
API Google Play Custom App Publishing, v1
Escopo	Descrição
https://www.googleapis.com/auth/androidpublisher	Ver e gerenciar sua conta de desenvolvedor do Google Play
API Google Play Developer Reporting, v1beta1
Escopo	Descrição
https://www.googleapis.com/auth/playdeveloperreporting	Acessar métricas e dados sobre os apps na sua conta de desenvolvedor do Google Play
API EMM do Google Play, v1
Escopo	Descrição
https://www.googleapis.com/auth/androidenterprise	Gerenciar dispositivos Android corporativos
API de serviços do Google Play Games, v1
Escopo	Descrição
https://www.googleapis.com/auth/androidpublisher	Ver e gerenciar sua conta de desenvolvedor do Google Play
https://www.googleapis.com/auth/drive.appdata	Ver, criar e excluir os próprios dados de configuração no Google Drive
https://www.googleapis.com/auth/games	Criar, editar e excluir suas atividades no Google Play Games
API de gerenciamento de serviços do Google Play Games, v1management
Escopo	Descrição
https://www.googleapis.com/auth/games	Criar, editar e excluir suas atividades no Google Play Games
API Google Play Games Services Publishing, v1configuration
Escopo	Descrição
https://www.googleapis.com/auth/androidpublisher	Ver e gerenciar sua conta de desenvolvedor do Google Play
API Google Search Console, v1
Escopo	Descrição
https://www.googleapis.com/auth/webmasters	Ver e gerenciar dados do Search Console para seus websites verificados
https://www.googleapis.com/auth/webmasters.readonly	Ver dados do Search Console para seus websites verificados
API Google Sheets, v4
Escopo	Descrição
https://www.googleapis.com/auth/drive	Ver, editar, criar e excluir todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.file	Ver, editar, criar e excluir somente os arquivos do Google Drive que você usa com este app
https://www.googleapis.com/auth/drive.readonly	Ver e baixar todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/spreadsheets	Ver, editar, criar e excluir todas as suas planilhas do Planilhas Google
https://www.googleapis.com/auth/spreadsheets.readonly	Ver todas as suas planilhas do Planilhas Google
Login do Google
Escopo	Descrição
email	Ver o endereço de e-mail principal da sua Conta do Google
openid	Associar suas informações pessoais a você no Google
profile	Ver suas informações pessoais, inclusive aquelas que você disponibilizou publicamente
Google Site Verification API, v1
Escopo	Descrição
https://www.googleapis.com/auth/siteverification	Gerencie a lista de sites e domínios controlados
https://www.googleapis.com/auth/siteverification.verify_only	Gerencie as verificações de seu novo site com o Google
API Google Slides, v1
Escopo	Descrição
https://www.googleapis.com/auth/drive	Ver, editar, criar e excluir todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.file	Ver, editar, criar e excluir somente os arquivos do Google Drive que você usa com este app
https://www.googleapis.com/auth/drive.readonly	Ver e baixar todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/presentations	Ver, editar, criar e excluir todas as apresentações do Apresentações Google
https://www.googleapis.com/auth/presentations.readonly	Ver todas as suas apresentações do Apresentações Google
https://www.googleapis.com/auth/spreadsheets	Ver, editar, criar e excluir todas as suas planilhas do Planilhas Google
https://www.googleapis.com/auth/spreadsheets.readonly	Ver todas as suas planilhas do Planilhas Google
API Google Tasks, v1
Escopo	Descrição
https://www.googleapis.com/auth/tasks	Criar, editar, organizar e excluir todas as suas tarefas
https://www.googleapis.com/auth/tasks.readonly	Visualize suas tarefas
API Google Vault, v1
Escopo	Descrição
https://www.googleapis.com/auth/ediscovery	Gerencie seus dados de eDiscovery
https://www.googleapis.com/auth/ediscovery.readonly	Visualize seus dados de eDiscovery
API Alert Center do Google Workspace, v1beta1
Escopo	Descrição
https://www.googleapis.com/auth/apps.alerts	Ver e excluir os alertas do Google Workspace do seu domínio e enviar feedback sobre alertas
API Google Workspace Events, v1
Escopo	Descrição
https://www.googleapis.com/auth/chat.app.memberships	Os apps no Google Chat podem ver, adicionar, atualizar e remover participantes de conversas e espaços por conta própria
https://www.googleapis.com/auth/chat.app.memberships.readonly	Os apps no Google Chat podem acessar as listas de participantes de conversas e espaços
https://www.googleapis.com/auth/chat.app.messages.readonly	Os apps no Google Chat podem ver todas as mensagens, o conteúdo delas e as reações associadas a elas
https://www.googleapis.com/auth/chat.app.spaces	Os apps no Google Chat podem criar por conta própria conversas e espaços e conferir ou atualizar os metadados deles (incluindo as configurações do histórico e de acesso)
https://www.googleapis.com/auth/chat.app.spaces.readonly	Os apps no Google Chat podem acessar conversas, espaços e os metadados associados a esse tipo de comunicação (incluindo as configurações do histórico e de acesso)
https://www.googleapis.com/auth/chat.memberships	Mostrar, adicionar, atualizar e remover participantes de conversas e espaços no Google Chat
https://www.googleapis.com/auth/chat.memberships.readonly	Ver os participantes nas conversas do Google Chat.
https://www.googleapis.com/auth/chat.messages	Ver, escrever, enviar, atualizar e excluir mensagens e o conteúdo delas, além de adicionar, ver e excluir reações a mensagens.
https://www.googleapis.com/auth/chat.messages.reactions	Ver, adicionar e excluir reações a mensagens e o conteúdo dessas reações no Google Chat
https://www.googleapis.com/auth/chat.messages.reactions.readonly	Ver reações a mensagens e o conteúdo dessas reações no Google Chat
https://www.googleapis.com/auth/chat.messages.readonly	Ver mensagens, o conteúdo delas e as reações a elas no Google Chat
https://www.googleapis.com/auth/chat.spaces	Criar conversas e espaços e conferir ou atualizar metadados (incluindo as configurações do histórico e de acesso) no Google Chat
https://www.googleapis.com/auth/chat.spaces.readonly	Mostrar o chat e os espaços no Google Chat
https://www.googleapis.com/auth/drive	Ver, editar, criar e excluir todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.file	Ver, editar, criar e excluir somente os arquivos do Google Drive que você usa com este app
https://www.googleapis.com/auth/drive.metadata	Ver e gerenciar metadados dos arquivos no seu Google Drive
https://www.googleapis.com/auth/drive.metadata.readonly	Ver informações sobre seus arquivos do Google Drive
https://www.googleapis.com/auth/drive.readonly	Ver e baixar todos os seus arquivos do Google Drive
https://www.googleapis.com/auth/meetings.space.created	Criar, editar e ver informações sobre as videoconferências do Google Meet criadas pelo app.
https://www.googleapis.com/auth/meetings.space.readonly	Conferir informações sobre suas videoconferências do Google Meet
API Google Workspace Marketplace, v2
Escopo	Descrição
https://www.googleapis.com/auth/appsmarketplace.license	Visualize as informações de licenciamento de seu aplicativo instalado
API Google Workspace Reseller, v1
Escopo	Descrição
https://www.googleapis.com/auth/apps.order	Gerenciar usuários no seu domínio
https://www.googleapis.com/auth/apps.order.readonly	Gerenciar usuários no seu domínio
API Groups Migration, v1
Escopo	Descrição
https://www.googleapis.com/auth/apps.groups.migration	Fazer o upload de mensagens para qualquer Grupo do Google no seu domínio
API Groups Settings, v1
Escopo	Descrição
https://www.googleapis.com/auth/apps.groups.settings	Ver e gerenciar as configurações de um grupo do G Suite
API Service Account Credentials, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Identity and Access Management (IAM), v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Infrastructure Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API KMS Inventory, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Kubernetes Engine, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/container	Acessar, editar, configurar e excluir seus dados do Google Kubernetes Engine e consultar o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/container.read-only	Acessar seus dados do Google Kubernetes Engine e o endereço de e-mail da sua Conta do Google
API Library Agent, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Serviços Locais, v1
Escopo	Descrição
https://www.googleapis.com/auth/adwords	Veja, edite, crie e exclua seus dados e contas do Google Ads.
API Looker (Google Cloud Core), v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
Serviço Gerenciado para Apache Kafka API, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API do Serviço Gerenciado para Microsoft Active Directory, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Manufacturer Center, v1
Escopo	Descrição
https://www.googleapis.com/auth/manufacturercenter	Gerenciar suas listagens de produtos no Google Manufacturer Center
API Merchant, reviews_v1beta
Escopo	Descrição
https://www.googleapis.com/auth/content	Gerencie suas listagens de produtos e contas do Google Shopping
API Migration Center, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API NetApp, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Network Connectivity, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Management de Rede, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Network Security, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Network Services, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Notebooks, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Observability, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API On-Demand Scanning, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
OpenID Connect, 1.0
Escopo	Descrição
email	Ver o endereço de e-mail principal da sua Conta do Google
openid	Associar suas informações pessoais a você no Google
profile	Ver suas informações pessoais, inclusive aquelas que você disponibilizou publicamente
API Oracle Database@Google Cloud, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Organization Policy, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API OS Config, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API PageSpeed Insights, v5
Escopo	Descrição
openid	Associar suas informações pessoais a você no Google
API Parallelstore, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Gerenciador de parâmetros, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Payments Reseller Subscription, v1
Escopo	Descrição
https://www.googleapis.com/auth/sdm.service	Ver e/ou controlar os dispositivos que você selecionou
API People, v1
Escopo	Descrição
https://www.googleapis.com/auth/contacts	Ver, editar, fazer o download e excluir permanentemente seus contatos
https://www.googleapis.com/auth/contacts.other.readonly	Ver e fazer o download de dados de contato salvos automaticamente em "Outros contatos"
https://www.googleapis.com/auth/contacts.readonly	Ver e baixar os seus contatos
https://www.googleapis.com/auth/directory.readonly	Ver e baixar o diretório do Google Workspace da sua organização
https://www.googleapis.com/auth/user.addresses.read	Veja seus endereços
https://www.googleapis.com/auth/user.birthday.read	Ver e fazer o download da sua data de nascimento
https://www.googleapis.com/auth/user.emails.read	Ver e baixar todos os endereços de e-mail da sua Conta do Google
https://www.googleapis.com/auth/user.gender.read	Ver seu sexo
https://www.googleapis.com/auth/user.organization.read	Ver as informações de ensino, do histórico de trabalho e da organização
https://www.googleapis.com/auth/user.phonenumbers.read	Ver e baixar os seus números de telefone pessoais
https://www.googleapis.com/auth/userinfo.email	Ver o endereço de e-mail principal da sua Conta do Google
https://www.googleapis.com/auth/userinfo.profile	Ver suas informações pessoais, inclusive aquelas que você disponibilizou publicamente
API Google Photos Library, v1
Escopo	Descrição
https://www.googleapis.com/auth/photoslibrary	Ver, fazer upload e organizar itens na sua biblioteca do Google Fotos
https://www.googleapis.com/auth/photoslibrary.appendonly	Adicionar à biblioteca do Google Fotos
https://www.googleapis.com/auth/photoslibrary.edit.appcreateddata	Editar as informações das suas fotos, vídeos e álbuns criados neste app, incluindo títulos, descrições e capas
https://www.googleapis.com/auth/photoslibrary.readonly	Ver sua biblioteca do Google Fotos
https://www.googleapis.com/auth/photoslibrary.readonly.appcreateddata	Gerenciar fotos adicionadas por este aplicativo
https://www.googleapis.com/auth/photoslibrary.sharing	Gerenciar álbuns compartilhados e adicionar itens a eles por você
API Places Aggregate, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Places (nova), v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Policy Analyzer, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Policy Assist
Escopo	Descrição
https://www.googleapis.com/auth/policyassist	Ver e gerenciar as recomendações de função do Policy Assist
API Policy Simulator, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Solucionador de problemas de políticas, v3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Pollen, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Pub/Sub Lite, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Public Certificate Authority, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Rapid Migration Assessment, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API de lances em tempo real, v1
Escopo	Descrição
https://www.googleapis.com/auth/realtime-bidding	Ver, criar, editar e excluir as entidades da sua conta do Authorized Buyers e do Open Bidding
API reCAPTCHA Enterprise, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
Recommendations AI (Beta), v1beta1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Recommender, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API SaaS Runtime, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API do portal SAS, v1alpha1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/sasportal	Ler, criar, atualizar e excluir seus dados do Portal SAS.
API do portal SAS (teste), v1alpha1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/sasportal	Ler, criar, atualizar e excluir seus dados do Portal SAS.
API Search Ads 360, v2
Escopo	Descrição
https://www.googleapis.com/auth/doubleclicksearch	Visualize e gerencie seus dados de publicidade no DoubleClick Search
API Search Ads 360 Reporting, v0
Escopo	Descrição
https://www.googleapis.com/auth/doubleclicksearch	Visualize e gerencie seus dados de publicidade no DoubleClick Search
API Secret Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Secure Source Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google.
API Security Command Center, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Security Posture, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
Proteção de Dados Sensíveis (DLP), v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API de acesso VPC sem servidor, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Service Consumer Management, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Service Control, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/servicecontrol	Gerenciar seus dados do Google Service Control
API Service Directory, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Service Management, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/service.management	Gerenciar sua configuração de serviço da API do Google
https://www.googleapis.com/auth/service.management.readonly	Ver sua configuração do serviço da Google API
API Service Networking, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/service.management	Gerenciar sua configuração de serviço da API do Google
API Service Usage, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/service.management	Gerenciar sua configuração de serviço da API do Google
API Smart Device Management, v1
Escopo	Descrição
https://www.googleapis.com/auth/sdm.service	Ver e/ou controlar os dispositivos que você selecionou
API Solar, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Storage Batch Operations, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Storage Transfer, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Street View Publish, v1
Escopo	Descrição
https://www.googleapis.com/auth/streetviewpublish	Publicar e gerenciar suas fotos em 360º no Google Street View
API Tag Manager, v2
Escopo	Descrição
https://www.googleapis.com/auth/tagmanager.delete.containers	Excluir seus contêineres do Gerenciador de tags do Google
https://www.googleapis.com/auth/tagmanager.edit.containers	Gerenciar seu contêiner do Gerenciador de tags do Google e os subcomponentes desse contêiner, excluindo o controle de versões e a publicação
https://www.googleapis.com/auth/tagmanager.edit.containerversions	Gerenciar as versões dos seus contêineres do Gerenciador de tags do Google
https://www.googleapis.com/auth/tagmanager.manage.accounts	Ver e gerenciar suas contas do Gerenciador de tags do Google
https://www.googleapis.com/auth/tagmanager.manage.users	Gerenciar as permissões de usuário da sua conta e contêiner do Gerenciador de tags do Google
https://www.googleapis.com/auth/tagmanager.publish	Publicar as versões dos seus contêineres do Gerenciador de tags do Google
https://www.googleapis.com/auth/tagmanager.readonly	Ver seu contêiner do Gerenciador de tags do Google e os subcomponentes desse contêiner
API Threat Intelligence, v1beta
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google.
API Traffic Director, v3
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Transcoder, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Vertex AI, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
https://www.googleapis.com/auth/cloud-platform.read-only	Ver seus dados nos serviços do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API AI Commerce Search, v2
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API VM Migration, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API VMware Engine, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Web Risk, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Indexing da Pesquisa Google na Web, v3
Escopo	Descrição
https://www.googleapis.com/auth/indexing	Enviar dados ao Google para indexação
API Web Security Scanner, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Workflow Executions, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Workflows, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API Workload Manager, v1
Escopo	Descrição
https://www.googleapis.com/auth/cloud-platform	Ver, editar, configurar e excluir seus dados do Google Cloud e conferir o endereço de e-mail da sua Conta do Google
API YouTube Analytics, v2
Escopo	Descrição
https://www.googleapis.com/auth/youtube	Gerenciar sua conta do YouTube
https://www.googleapis.com/auth/youtube.readonly	Visualize sua conta do YouTube
https://www.googleapis.com/auth/youtubepartner	Ver e gerenciar seus ativos e conteúdos associados no YouTube
https://www.googleapis.com/auth/yt-analytics-monetary.readonly	Ver relatórios monetários e não monetários do YouTube Analytics sobre seu conteúdo do YouTube
https://www.googleapis.com/auth/yt-analytics.readonly	Visualize os relatórios do YouTube Analytics para seu conteúdo no YouTube
API YouTube Data v3, v3
Escopo	Descrição
https://www.googleapis.com/auth/youtube	Gerenciar sua conta do YouTube
https://www.googleapis.com/auth/youtube.channel-memberships.creator	Ver uma lista dos membros ativos atuais do canal, do nível deles e de quando se tornaram membros
https://www.googleapis.com/auth/youtube.force-ssl	Ver, editar e excluir permanentemente vídeos, classificações, comentários e legendas do YouTube
https://www.googleapis.com/auth/youtube.readonly	Visualize sua conta do YouTube
https://www.googleapis.com/auth/youtube.upload	Gerenciar seus vídeos do YouTube
https://www.googleapis.com/auth/youtubepartner	Ver e gerenciar seus ativos e conteúdos associados no YouTube
https://www.googleapis.com/auth/youtubepartner-channel-audit	Visualiza as informações particulares do seu canal que são relevantes para o processo de auditoria com um parceiro do YouTube
API YouTube Reporting, v1
Escopo	Descrição
https://www.googleapis.com/auth/yt-analytics-monetary.readonly	Ver relatórios monetários e não monetários do YouTube Analytics sobre seu conteúdo do YouTube
https://www.googleapis.com/auth/yt-analytics.readonly	Visualize os relatórios do YouTube Analytics para seu conteúdo no YouTube
Isso foi útil?

Nenhuma recomendação no momento.

Tente fazer login na sua Conta do Google.

Exceto em caso de indicação contrária, o conteúdo desta página é licenciado de acordo com a Licença de atribuição 4.0 do Creative Commons, e as amostras de código são licenciadas de acordo com a Licença Apache 2.0. Para mais detalhes, consulte as políticas do site do Google Developers. Java é uma marca registrada da Oracle e/ou afiliadas.

Última atualização 2026-09-16 UTC.