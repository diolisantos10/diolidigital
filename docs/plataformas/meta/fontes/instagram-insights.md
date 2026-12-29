---
titulo: "Instagram Platform — insights (guia)"
url: https://developers.facebook.com/documentation/instagram-platform/insights
capturado_em: 2026-12-29
hash: 2f81487bd4c32ec9
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Esta página foi traduzida do inglês para outro idioma usando IA. O conteúdo traduzido por IA pode conter erros, omissões ou divergências de sentido. Como a tradução automática pode ser imprecisa ou pouco clara, consulte o conteúdo original em inglês desta página para validar as orientações corretas.
Isso foi útil?
Insights da plataforma do Instagram
Updated: 14 de dez de 2026
Copiar para LLM
Ver como Markdown
Este guia mostra como obter insights sobre contas profissionais e mídias do Instagram dos usuários do seu app usando a Plataforma do Instagram.
Neste guia, os termos usuário do Instagram e conta profissional do Instagram são usados como sinônimos. Um objeto de usuário do Instagram representa a conta profissional do usuário do seu app no Instagram.
Antes de começar
Você precisará do seguinte:
Requisitos
Este guia considera que você leu a Visão geral da plataforma do Instagram e implementou os componentes necessários para usar a API, como um fluxo de login da Meta e um servidor de webhooks para receber notificações.
	API do Instagram com Login Unificado	API do Instagram com o Login do Instagram	API do Instagram com o Login do Facebook

Tokens de acesso
	
Token de acesso do usuário do sistema de integração comercial
	
Token de acesso do usuário do Instagram
	
Token de acesso do usuário do Facebook

URL de hospedagem
	
graph.facebook.com
	
graph.instagram.com
	
graph.facebook.com

Tipo de login
	
Login do Facebook para Empresas
	
Login de Empresa no Instagram
	
Login do Facebook para Empresas

Permissões
	
instagram_basic
instagram_manage_insights
	
instagram_business_basic
instagram_business_manage_insights
	
instagram_basic
instagram_manage_insights
pages_read_engagement
Caso uma função tenha sido concedida ao usuário do app na Página conectada à respectiva conta profissional do Instagram por meio do Gerenciador de Negócios, seu app também precisará da seguinte permissão:
ads_management
ads_read
Nível de acesso
Advanced Access se o app atender a contas profissionais do Instagram que você não possui nem gerencia
Acesso padrão se o app atender a contas profissionais do Instagram que você possui ou gerencia e que foram adicionadas ao app no Painel de Apps.
Pontos de extremidade
GET /<INSTAGRAM_MEDIA_ID>/insights, para obter métricas sobre um objeto de mídia.
GET /<INSTAGRAM_ACCOUNT_ID>/insights, para obter métricas sobre uma conta comercial ou de criador de conteúdo do Instagram.
Consulte a documentação de cada endpoint para ver requisitos adicionais de métricas, parâmetros e permissões.
UTC
Os registros de data e hora das respostas da API usam o formato UTC com deslocamento zero e são formatados de acordo com a norma ISO-8601. Por exemplo: 2019-04-05T07:56:32+0000
Assinaturas de eventos de webhook
story_insights – Disponível somente na API do Instagram com o Login do Facebook.
Limitações
Insights sobre a mídia
Métricas como comments, likes, views e viewers retornam o engajamento apenas da mídia do Instagram e não incluem dados de outras plataformas. Por exemplo, comments retorna o número de comentários em uma foto, mas não comentários em anúncios que contêm essa foto. Use total_comments, total_likes, total_views e total_viewers no ponto de extremidade de insights para receber contagens agregadas que incluem engajamento de mídia de anúncio promovida/turbinada. Essas métricas totais e viewers não estão disponíveis para a API do Instagram com Login do Instagram.
A mídia do Instagram de vídeo ao vivo só pode ser lida durante a transmissão desse conteúdo.
Essa API retorna apenas dados de mídia de propriedade de contas profissionais do Instagram. Ela não pode ser usada para obter dados de mídia de propriedade de contas pessoais do Instagram.
Insights sobre contas
Algumas métricas não estão disponíveis para contas do Instagram com menos de 100 seguidores.
Algumas métricas, como viewers, total_views, follower_demographics_percentage e active_follower_count, não estão disponíveis para a API do Instagram com Login do Instagram.
Os dados de métricas do usuário são armazenados por até 90 dias, a menos que a tabela Métricas indique o contrário.
Só é possível obter informações de um usuário por vez.
Insights sobre Páginas do Facebook não poderão ser acessados.
Se os dados de insights solicitados não existirem ou estiverem indisponíveis, a API retornará um conjunto vazio para as métricas individuais, em vez de 0.
Exemplos
Solicitação de conta do Instagram
O exemplo de API do Instagram com Login do Facebook a seguir obtém os valores totais das métricas views, viewers e profile_views para a conta profissional do usuário do seu app no Instagram.
Para obter métricas sobre uma conta comercial ou de criador de conteúdo do Instagram, consulte o ponto de extremidade GET /<INSTAGRAM_USER_ID>/insights com estes parâmetros:
metric definido como uma lista separada por vírgulas das métricas: views, viewers e profile_views.
period definido como day
metric_type definido como total_value
GET graph.facebook.com/17841405822304914/insights
    ?metric=views,viewers,profile_views
    &period=day
    &metric_type=total_value
Exemplo de resposta
Se o processo for bem-sucedido, o app receberá uma matriz data com um objeto por métrica. Cada objeto inclui o nome, o período, o título, a descrição, o valor total e a identificação da métrica.
{
  "data": [
    {
      "name": "views",
      "period": "day",
      "title": "Views",
      "description": "The number of times your content was played or displayed. Content includes reels, posts, stories.",
      "total_value": {
        "value": 32
      },
      "id": "instagram_business_account_id/insights/views/day"
    },
    {
      "name": "viewers",
      "period": "day",
      "title": "Viewers",
      "description": "The number of Accounts Center accounts that have viewed your content at least once. Content includes reels, posts, stories, videos, live videos and ads. This metric is estimated.",
      "total_value": {
        "value": 12
      },
      "id": "instagram_business_account_id/insights/viewers/day"
    },
    {
      "name": "profile_views",
      "period": "day",
      "title": "Profile visits",
      "description": "The number of times your profile was visited.",
      "total_value": {
        "value": 15
      },
      "id": "instagram_business_account_id/insights/profile_views/day"
    }
  ]
}
Solicitação de mídia do Instagram
O exemplo de API do Instagram com o Login do Facebook a seguir obtém as métricas views, viewers e total_interactions para a publicação no Instagram do usuário do seu app durante a vida útil da publicação.
Para obter métricas de mídia de uma conta empresarial ou de criador de conteúdo do Instagram, consulte o ponto de extremidade GET /<INSTAGRAM_MEDIA_ID>/insights com o parâmetro metric definido como uma lista separada por vírgulas das métricas: views, viewers e total_interactions.
GET graph.facebook.com/17841491440582230/insights
    ?metric=views,viewers,total_interactions
Exemplo de resposta
Se o processo for bem-sucedido, o app receberá uma matriz data com um objeto por métrica. Cada objeto inclui o nome, o período, os valores, o título, a descrição e a identificação da métrica.
{
  "data": [
    {
      "name": "views",
      "period": "lifetime",
      "values": [
        {
          "value": 13
        }
      ],
      "title": "Views",
      "description": "The number of times your post was played or displayed.",
      "id": "media_id/insights/views/lifetime"
    },
    {
      "name": "viewers",
      "period": "lifetime",
      "values": [
        {
          "value": 13
        }
      ],
      "title": "Viewers",
      "description": "The number of Accounts Center accounts that have viewed your post at least once, not including views from ads. This metric is estimated.",
      "id": "media_id/insights/viewers/lifetime"
    },
    {
      "name": "total_interactions",
      "period": "lifetime",
      "values": [
        {
          "value": 8
        }
      ],
      "title": "Post interactions",
      "description": "The number of likes, saves, comments and shares on your post minus the number of unlikes, unsaves and deleted comments.",
      "id": "media_id/insights/total_interactions/lifetime"
    }
  ]
}
Próximas etapas
Consulte a referência da API para ver todas as métricas disponíveis para contas empresariais e de criadores de conteúdo do Instagram e os respectivos objetos de mídia do Instagram.
Você achou esta página útil?