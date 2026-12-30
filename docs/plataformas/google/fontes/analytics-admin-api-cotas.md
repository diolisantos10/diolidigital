---
titulo: "Google Analytics — Admin API (GA4): cotas (LACUNA 2026-08-06: página curta, 1180 chars úteis, abaixo do piso)"
url: https://developers.google.com/analytics/devguides/config/admin/v1/quotas?hl=pt-br
capturado_em: 2026-12-30
hash: a2207b78b0878b9b
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

O Google usa tecnologia de IA na tradução de conteúdos para seu idioma de preferência. As traduções com IA podem ter erros.
Envie comentários
Limites e cotas da API Admin 
Nesta página
Limites de exclusão de usuários

Os limites e as cotas a seguir se aplicam à API Admin, além dos limites e cotas compartilhados para todo o uso da API Google Analytics. Os limites de cota podem ser limitados para projetos que violam os Termos de Serviço do Google Analytics.

Nome da cota	Limite
Solicitações por minuto	1.200
Solicitações por minuto por usuário	600
Gravações por minuto	600
Gravações por minuto por usuário	180
Exclusões de usuários por dia e propriedade	500

Cada solicitação à API Admin do Google Analytics consome cotas de Requests per minute e Requests per minute per user. Uma solicitação para qualquer método que altere a configuração da conta do Google Analytics de alguma forma (métodos create, patch, delete, archive, update) também consome cotas de Writes per minute e Writes per minute per user.

Para mais informações sobre como limitar o número total de solicitações de API por usuário, consulte Como limitar o uso da API.

Limites de exclusão de usuários

A API Admin do Google Analytics limita as solicitações ao método properties.submitUserDeletion a 500 por dia para cada propriedade do Google Analytics, não para cada projeto do Google Cloud. Distribuir solicitações em vários projetos do Google Cloud não aumenta esse limite e viola os Termos de Serviço das APIs do Google.

O limite de exclusão de usuários não foi projetado para exclusões em grande volume, como 100.000 ou mais solicitações de exclusão. Para remover dados históricos anteriores a uma data específica em grande escala, use as solicitações de exclusão de dados e selecione Excluir todos os parâmetros de todos os eventos. Para limitar o tempo de retenção de dados no nível do usuário e do evento pelo Google Analytics, chame o método properties.updateDataRetentionSettings para ajustar as configurações de retenção de dados da propriedade.

Isso foi útil?
Envie comentários

Nenhuma recomendação no momento.

Tente fazer login na sua Conta do Google.

Exceto em caso de indicação contrária, o conteúdo desta página é licenciado de acordo com a Licença de atribuição 4.0 do Creative Commons, e as amostras de código são licenciadas de acordo com a Licença Apache 2.0. Para mais detalhes, consulte as políticas do site do Google Developers. Java é uma marca registrada da Oracle e/ou afiliadas.

Última atualização 2026-12-11 UTC.