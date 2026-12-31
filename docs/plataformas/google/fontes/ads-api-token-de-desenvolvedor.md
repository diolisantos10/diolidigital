---
titulo: "Google Ads API — token de desenvolvedor"
url: https://developers.google.com/google-ads/api/docs/get-started/dev-token?hl=pt-br
capturado_em: 2026-12-31
hash: 9ac35b133207349d
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

O Google usa tecnologia de IA na tradução de conteúdos para seu idioma de preferência. As traduções com IA podem ter erros.
Envie comentários
Token de desenvolvedor 

O token de desenvolvedor é uma string alfanumérica de 22 caracteres que era usada para conectar seu app à API Google Ads. Os tokens de desenvolvedor foram desativados em 9 de setembro de 2026. Este guia resume as mudanças e lista as perguntas frequentes sobre essa migração para ajudar os desenvolvedores.

Importante: não conhece a API Google Ads? Você não precisa mais de um token de desenvolvedor nem de uma conta de administrador do Google Ads para começar. Agora o acesso à API é gerenciado diretamente no seu projeto na nuvem do Google Cloud: ao ativar a API, você recebe acesso de teste (15.000 operações por dia em contas de teste) e pode solicitar o acesso explorer na página de visão geral da API Google Ads (análise automática e aprovação na maioria dos casos, para até 2.880 operações por dia em contas de produção). Siga o guia de início rápido "Faça sua primeira chamada" ou conecte um assistente de IA ao servidor MCP do Google Ads.

Acesse a Visão geral da API Google Ads no Console do Cloud

Mudanças na desativação do token de desenvolvedor

Fizemos várias mudanças na experiência de integração da API Google Ads e no gerenciamento de acesso à API como parte da descontinuação do token de desenvolvedor. Esta seção destaca as principais mudanças.

Os níveis de acesso à API estão associados aos projetos do Google Cloud

Vamos desativar os tokens de desenvolvedor em 9 de setembro de 2026. O nível de acesso atual e ativo do seu token de desenvolvedor foi transferido automaticamente para seus projetos na nuvem do Google Cloud com base na atividade da API nos 90 dias anteriores à desativação. Você pode continuar enviando tokens de desenvolvedor nos cabeçalhos de chamada de API, mas isso é opcional e ignorado pelos servidores de API. O código atual vai continuar funcionando sem mudanças. Os níveis de acesso à API são determinados pelo projeto do Google Cloud usado para gerar as credenciais do OAuth.

Se o app usa o fluxo de trabalho de autenticação do usuário, esse é o projeto que tem o ID do cliente e a chave secreta do cliente OAuth.
Se você usar o fluxo de trabalho da conta de serviço, esse será o projeto que possui sua conta de serviço.
Uma nova experiência de inscrição na API Google Ads
Observação: se você é um desenvolvedor que precisa de acesso à API de rastreamento de conversões de apps, continue se inscrevendo para receber um token de desenvolvedor na página da Central de API.

Você pode se inscrever para acessar a API Google Ads diretamente no console do Google Cloud sem precisar de uma conta de administrador do Google Ads. Não se inscreva para receber um token de desenvolvedor na página da Central de API nem tente solicitar acesso à API na página da Central de API na sua conta de administrador do Google Ads, já que esses processos foram transferidos para o console do Google Cloud e não serão processados se forem iniciados na página da Central de API.

Uma nova experiência de gerenciamento de acesso à API

Desativamos todas as novas funcionalidades de inscrição e gerenciamento de acesso à API, como a solicitação de acesso à API e o gerenciamento de níveis de acesso à API na página da Central de API nas contas de administrador do Google Ads. Essas funcionalidades estão disponíveis na página de visão geral da API Google Ads no console do Google Cloud.

Você ainda pode acessar a página da Central de API para consultar seus detalhes históricos de desenvolvedor. Esta página será desativada no futuro.

Novos códigos de erro

Na v25 e em versões mais recentes, a API Google Ads vai gerar um erro AuthorizationError.CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION se você tentar usar um projeto na nuvem do Google Cloud com acesso de teste para fazer chamadas para uma conta de produção. As versões mais antigas da API (v24 e anteriores) geram um erro AuthorizationError.ACTION_NOT_PERMITTED. Se você encontrar esse erro, acesse a página de visão geral da API Google Ads do seu projeto na nuvem do Google Cloud e solicite o acesso Explorer.

A verificação de marca é obrigatória para os acessos básico e padrão

Para novos aplicativos de acesso básico e padrão, é necessário concluir a verificação de marca do seu projeto do Google Cloud. Os titulares de acesso atuais não precisam concluir a verificação de marca, mas é recomendável.

Depois que você concluir a verificação de marca e enviar o pedido, o Google vai analisar automaticamente seu pedido de acesso básico, geralmente em alguns minutos.

Devido a essas atualizações de processo, todas as solicitações de acesso básico pendentes foram encerradas como parte da transição de 9 de setembro de 2026. Se a inscrição foi encerrada, você recebeu um e-mail com detalhes. Solicite novamente o acesso básico na página de visão geral da API Google Ads.

Novos e-mails de contato da API

Como estamos nos preparando para desativar a página da Central de API, vamos passar a usar a lista de usuários proprietários e editores no seu projeto do Google Cloud como o único canal para comunicações administrativas e de conformidade obrigatória. Para garantir uma transição tranquila, vamos continuar enviando temporariamente avisos obrigatórios de serviço (MSAs, na sigla em inglês) para o endereço de e-mail listado na sua Central de API. Vamos manter você informado sobre a finalização da transição dos nossos canais de comunicação.

O que fazer se você já é um desenvolvedor

Revise os níveis de acesso à API do seu projeto do Google Cloud: se você já é um desenvolvedor, recomendamos que revise a página de visão geral da API Google Ads dos seus projetos do Google Cloud para garantir que eles tenham o mesmo nível de acesso à API do seu token de desenvolvedor atual. Siga as instruções neste guia para resolver as discrepâncias que encontrar.

Revise seu endereço de e-mail para contato da API: acesse a página do IAM (Identity and Access Management) do seu projeto na nuvem do Google Cloud. Verifique se os desenvolvedores e gerentes de contas ativos do Google Ads têm os papéis de proprietário ou editor atribuídos no seu projeto na nuvem do Google Cloud. Vamos começar a enviar avisos obrigatórios de serviço (MSAs, na sigla em inglês) para esses endereços de e-mail para informar sobre mudanças futuras na API Google Ads. Vamos continuar enviando MSAs para o endereço de e-mail para contato listado na sua Central de API por um período temporário e informaremos você sempre que esse processo for atualizado.

Corrija o código do app: recomendamos que você atualize o app para deixar de enviar um token de desenvolvedor como parte das chamadas de API. Publicamos versões atualizadas das bibliotecas de cliente, do servidor MCP do Google Ads e do Assistente para desenvolvedores da API Google Ads, que permitem fazer chamadas de API sem definir um token de desenvolvedor. Vamos começar a rejeitar tokens de desenvolvedor em chamadas de API em uma versão principal futura da API Google Ads. Se o app usa essas bibliotecas, atualize as dependências dele para usar a versão mais recente.

Entre em contato com o suporte da API Google Ads se precisar de mais ajuda ou tiver outras dúvidas.

Perguntas frequentes

A seção a seguir responde a perguntas frequentes sobre a descontinuação do token de desenvolvedor e os níveis de acesso à API.

O que acontece com os níveis de acesso à API?

Os níveis de acesso à API ainda são aplicados na API Google Ads. No entanto, elas são concedidas ao seu projeto do console do Google Cloud, e não ao seu token de desenvolvedor. Quando você faz chamadas de API, os níveis de acesso à API são determinados pelo projeto do Google Cloud que você usou para gerar as credenciais do OAuth.

Se o app usa o fluxo de trabalho de autenticação do usuário, esse é o projeto que tem o ID do cliente e a chave secreta do cliente OAuth.
Se você usar o fluxo de trabalho da conta de serviço, esse será o projeto que possui sua conta de serviço.
Como os projetos foram identificados para a transferência dos níveis de acesso da API?

Se você já tinha um token de desenvolvedor aprovado antes de 9 de setembro de 2026, os níveis de acesso dele foram transferidos para seus projetos do Google Cloud da seguinte forma:

Analisamos os registros de chamadas de API dos 90 dias anteriores à desativação para identificar quais projetos na nuvem foram usados para fazer chamadas de API com seu token de desenvolvedor aprovado.
Atribuímos os níveis de acesso à API do token de desenvolvedor a todos os projetos do Cloud identificados.
Posso ter vários projetos na nuvem com diferentes níveis de acesso após essa mudança?

Sim, é possível ter vários projetos na nuvem do Google Cloud com diferentes níveis de acesso à API. Por exemplo, você pode ter um projeto na nuvem do Google Cloud com acesso básico e outro projeto na nuvem do Google Cloud com acesso padrão.

Exemplo

Por exemplo, suponha que você tenha quatro tokens de desenvolvedor e seis projetos na nuvem com os seguintes detalhes:

Token de desenvolvedor 1: abcdefghijkl1234567890 tem acesso padrão. Ele foi usado com os IDs de projeto: 1234567890, 5678912345, 45678912345.
Token de desenvolvedor 2: xyzabcdefghi6789012345 tem acesso básico. Ele foi usado com os IDs de projeto: 1231235678.
Token de desenvolvedor 3: asdfgflkjhjz7654321012 tem acesso básico, mas nunca foi usado para fazer uma chamada de API. Ele foi aprovado nos 90 dias anteriores a 9 de setembro de 2026.
Token de desenvolvedor 4: qwertypoiuyu6543298790 tinha acesso padrão, mas não foi usado nos 90 dias anteriores a 9 de setembro de 2026. O ID do projeto 9876564900 foi usado com esse token de desenvolvedor mais de 90 dias antes dessa data.
Projeto na nuvem: o ID do projeto na nuvem 7171234567 nunca foi usado com nenhum dos tokens de desenvolvedor para fazer uma chamada de API.

Os níveis de acesso à API foram transferidos dos tokens de desenvolvedor para os projetos do Google Cloud da seguinte forma:

Token de desenvolvedor	ID do projeto	Nível de acesso	Explicação
abcdefghijkl1234567890	1234567890	Acesso padrão	O token de desenvolvedor e o ID do projeto estão associados um ao outro.
abcdefghijkl1234567890	5678912345	Acesso padrão	O token de desenvolvedor e o ID do projeto estão associados um ao outro.
abcdefghijkl1234567890	45678912345	Acesso padrão	O token de desenvolvedor e o ID do projeto estão associados um ao outro.
xyzabcdefghi6789012345	1231235678	Acesso básico	O token de desenvolvedor e o ID do projeto estão associados um ao outro.
asdfgflkjhjz7654321012	--	--	O acesso à API do token de desenvolvedor não foi transferido para nenhum projeto, já que ele nunca foi usado para fazer uma chamada de API.
qwertypoiuyu6543298790	9876564900	Testar o acesso	O acesso à API do token de desenvolvedor foi revogado devido à inatividade por 90 dias. O nível de acesso à API do projeto é definido como acesso de teste por padrão.
--	7171234567	Testar o acesso	Este é um novo projeto que não foi usado com nenhum token de desenvolvedor. O nível de acesso à API do projeto é definido como "Acesso de teste" por padrão.
Eu tinha mais de um token de desenvolvedor aprovado. Quais projetos receberam níveis de acesso à API?

Os níveis de acesso de cada token de desenvolvedor aprovado foram transferidos para os projetos na nuvem do Google Cloud associados a esse token. Confira um exemplo.

Usei vários projetos do Google Cloud. Quais projetos receberam níveis de acesso à API?

Se você usou vários projetos na nuvem do Google Cloud com seu token de desenvolvedor aprovado nos 90 dias anteriores a 9 de setembro de 2026, todos esses projetos receberam os mesmos níveis de acesso à API que seu token de desenvolvedor. Confira um exemplo.

Os níveis de acesso à API foram atribuídos a um projeto que não uso mais. Como posso corrigir esse problema?

Se o acesso à API Google Ads estiver atribuído a um projeto na nuvem do Google Cloud que você não usa mais, nenhuma ação adicional será necessária. O Google vai revogar o acesso à API do projeto não utilizado após 90 dias de inatividade.

Os níveis de acesso à API não foram atribuídos ao meu projeto do Google Cloud. Como posso corrigir esse problema?

Seu projeto do Google Cloud não herdou o nível de acesso do token de desenvolvedor, provavelmente porque você nunca usou o token de desenvolvedor e o projeto na nuvem para fazer uma chamada de API ou o acesso à API do token de desenvolvedor expirou devido à inatividade. Para corrigir o problema, solicite o nível de acesso à API adequado para esse projeto na página de visão geral da API Google Ads. Confira um exemplo.

Onde posso ver os níveis de acesso à API do meu projeto?

Confira o nível de acesso à API do seu projeto do Google Cloud na página de visão geral da API Google Ads.

Como faço para solicitar níveis de acesso mais altos à API?

É possível solicitar níveis de acesso à API mais altos para seu projeto do Google Cloud na página de visão geral da API Google Ads.

O que aconteceu com meu pedido de acesso à API que estava pendente?

Todas as solicitações de acesso básico pendentes que você iniciou na Central de API da sua conta de administrador do Google Ads antes de 9 de setembro de 2026 foram encerradas. Solicite novamente o acesso básico na página de visão geral da API Google Ads do seu projeto na nuvem do Google Cloud. Se você foi afetado por essa mudança, recebeu um e-mail com instruções.

O Google continua analisando as solicitações de acesso padrão pendentes que você iniciou na Central de API da sua conta de administrador do Google Ads antes de 9 de setembro de 2026. Se o Google aprovar sua inscrição, o projeto do Google Cloud associado ao seu token de desenvolvedor receberá acesso padrão.

Posso associar novamente meu token de desenvolvedor aprovado a um novo projeto do Google Cloud?

Antes de 9 de setembro de 2026, a equipe da API Google Ads permitia a reassociação de um token de desenvolvedor a um novo projeto do Google Cloud em casos específicos. Isso não é mais aceito desde 9 de setembro de 2026, já que desativamos os tokens de desenvolvedor. Se você precisar usar um novo projeto do Google Cloud, solicite o acesso adequado à API na página de visão geral da API Google Ads do seu projeto do Google Cloud.

Tenho um token de desenvolvedor aprovado, mas nunca o usei. Posso usar esse token de desenvolvedor?

Não, não é possível usar esse token de desenvolvedor. Há duas possibilidades:

Seu acesso ao token de desenvolvedor pode ser revogado por inatividade: de acordo com as políticas do Google, o Google pode revogar seu token da API se ele não for usado de forma consecutiva por 90 dias. Se você não usa seu token de desenvolvedor há algum tempo, é provável que os níveis de acesso dele tenham sido revogados por inatividade. Se esse for o caso, solicite novamente o acesso à API para seu projeto do Google Cloud na página de visão geral da API Google Ads. Confira um exemplo.

Seu token de desenvolvedor foi aprovado nos 90 dias anteriores a 9 de setembro de 2026, mas você nunca o usou: como você nunca usou seu token de desenvolvedor aprovado com um projeto do Google Cloud antes de 9 de setembro de 2026, os níveis de acesso dele não foram transferidos para o projeto na nuvem. Por isso, não é mais possível usar seu token de desenvolvedor. Se você fizer uma chamada de API para uma conta de produção com esse token de desenvolvedor, a API Google Ads vai gerar um erro CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION na v25 e em versões mais recentes. Na v24 e em versões anteriores, a API gera um erro ACTION_NOT_PERMITTED. Para corrigir o erro, solicite o acesso adequado à API na página de visão geral da API Google Ads do seu projeto na nuvem do Google Cloud. Confira um exemplo.

Nesses dois casos, você pode solicitar o acesso Explorer e o nível de acesso básico e receber uma análise automática. Não é mais necessário trabalhar com a equipe de compliance do Google para concluir o processo de análise. Se você precisar de acesso padrão, será necessária uma revisão manual. No entanto, você pode compartilhar os detalhes do seu token de desenvolvedor aprovado ao solicitar o acesso padrão para que a equipe de compliance possa analisar sua nova solicitação de acesso padrão.

Posso parar de enviar tokens de desenvolvedor como parte das minhas solicitações de API?

Sim, você pode deixar de enviar tokens de desenvolvedor como parte das suas solicitações de API. Se você usa uma biblioteca de cliente, talvez seja necessário fazer upgrade para a versão mais recente. Verifique os registros de alterações da biblioteca para confirmar se ela permite fazer chamadas de API sem especificar um token de desenvolvedor.

Eu fiz parte do programa piloto de nível de acesso gerenciado do Cloud. Como isso pode me afetar?

O programa piloto de nível de acesso gerenciado do Cloud foi lançado para que os desenvolvedores do Google Cloud possam fazer chamadas de API sem enviar um token de desenvolvedor como parte da solicitação de API. Como os tokens de desenvolvedor foram desativados, esse programa foi descontinuado.

Os níveis de acesso do seu token de desenvolvedor ativo foram transferidos para o projeto do Google Cloud. Portanto, o código atual vai continuar funcionando sem mudanças. Se você precisar usar um novo projeto na nuvem do Google Cloud, solicite acesso à API na página de visão geral da API Google Ads do seu projeto na nuvem do Google Cloud.

Meu token de desenvolvedor fazia parte de uma lista de permissões. Como isso pode me afetar?

O Google pode executar programas piloto que dão a alguns desenvolvedores acesso a recursos experimentais. O acesso a esses recursos às vezes é fornecido adicionando seu token de desenvolvedor a uma lista de permissões. Se você participou de um programa piloto desse tipo, não precisa fazer nada.

Atualizamos todos os programas piloto para usar projetos na nuvem do Google Cloud em vez de tokens de desenvolvedor como mecanismo de inclusão na lista de permissões e transferimos o status da lista de permissões do token de desenvolvedor para os projetos na nuvem associados do Google Cloud. Seu código atual vai continuar funcionando sem mudanças. Se você continuar tendo problemas, entre em contato com o gerente de contas do Google que inscreveu você no programa piloto.

Tenho um token de desenvolvedor aprovado e quero usá-lo com um novo projeto do Google Cloud. Isso é permitido?

Não, não é possível usar um novo projeto na nuvem do Google Cloud com seu token de desenvolvedor aprovado. Como você nunca usou seu token de desenvolvedor aprovado com o novo projeto do Google Cloud antes de 9 de setembro de 2026, os níveis de acesso dele não foram transferidos para o projeto na nuvem. A API Google Ads não usa mais tokens de desenvolvedor para determinar os níveis de acesso à API, e os novos projetos do Google Cloud usam o acesso de teste por padrão.

Se você fizer uma chamada de API para uma conta de produção com esse token de desenvolvedor, a API Google Ads vai gerar um erro CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION na v25 e em versões mais recentes. Na v24 e em versões anteriores, a API gera um erro ACTION_NOT_PERMITTED. Para corrigir o erro, solicite o acesso adequado à API na página de visão geral da API Google Ads do seu projeto do Google Cloud. Confira um exemplo.

Meu token de desenvolvedor vazou externamente. Preciso redefinir meu token de desenvolvedor?

Não, não é necessário redefinir o token de desenvolvedor nesse caso. Como transferimos os níveis de acesso à API do seu token de desenvolvedor para o projeto do Google Cloud, um usuário não autorizado não pode mais usar seu token de desenvolvedor com o próprio projeto do Google Cloud.

O que vai acontecer com a Central de API?

A página atual da Central de API na conta de administrador do Google Ads foi descontinuada e será removida em breve. Se você já tiver um token de desenvolvedor, poderá fazer login na sua conta de administrador do Google Ads e conferir os detalhes. No entanto, elas são fornecidas apenas para sua referência. Não realize tarefas relacionadas aos níveis de acesso do token de desenvolvedor, como solicitar níveis de acesso mais altos da API nesta página.

Se você precisar solicitar níveis de acesso mais altos à API, faça isso na página de visão geral da API Google Ads do seu projeto na nuvem do Google Cloud.

Ainda preciso de uma conta de administrador do Google Ads para usar a API Google Ads?

Não é mais necessário ter uma conta de admin do Google Ads para usar a API Google Ads. Você só precisa de uma conta de administrador se quiser vincular e gerenciar várias contas usando a API.

Sou um novo desenvolvedor. Como faço para me inscrever na API Google Ads?

Siga as instruções no guia para iniciantes para se inscrever na API Google Ads. Não se inscreva para receber um token de desenvolvedor na Central de API da sua conta de admin do Google Ads. Essas inscrições não serão processadas. A Central de API será desativada em breve.

Quais permissões do IAM são necessárias para gerenciar os níveis de acesso da API?

Você precisa de permissões de gerenciamento de cota para seu projeto na nuvem do Google Cloud para gerenciar os níveis de acesso da API Google Ads. Por padrão, as permissões necessárias estão incluídas nos seguintes papéis: Proprietário, Editor, Administrador de cotas e Administrador do Service Usage. Consulte a documentação de permissões de cota para mais informações.

Verifique a página do IAM do seu projeto na nuvem do Google Cloud para ver os papéis atribuídos. Trabalhe com o administrador do projeto na nuvem do Google Cloud para conceder os papéis do IAM necessários para o projeto na nuvem do Google Cloud.

Avançar
Níveis de acesso e uso permitido
Isso foi útil?
Envie comentários

Nenhuma recomendação no momento.

Tente fazer login na sua Conta do Google.

Exceto em caso de indicação contrária, o conteúdo desta página é licenciado de acordo com a Licença de atribuição 4.0 do Creative Commons, e as amostras de código são licenciadas de acordo com a Licença Apache 2.0. Para mais detalhes, consulte as políticas do site do Google Developers. Java é uma marca registrada da Oracle e/ou afiliadas.

Última atualização 2026-12-30 UTC.