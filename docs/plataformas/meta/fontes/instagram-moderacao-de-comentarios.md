---
titulo: "Instagram — comentários e moderação por API"
url: https://developers.facebook.com/documentation/instagram-platform/comment-moderation
capturado_em: 2026-12-29
hash: 1e846ea62dc3c9ff
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Esta página foi traduzida do inglês para outro idioma usando IA. O conteúdo traduzido por IA pode conter erros, omissões ou divergências de sentido. Como a tradução automática pode ser imprecisa ou pouco clara, consulte o conteúdo original em inglês desta página para validar as orientações corretas.
Isso foi útil?
Moderação de comentários
Updated: 8 de dez de 2026
Copiar para LLM
Ver como Markdown
Este guia mostra como receber, responder, excluir, ocultar/reexibir e desabilitar/habilitar comentários em mídias do Instagram dos usuários do seu app que utilizam a plataforma.
Este guia usa usuário do Instagram e conta profissional do Instagram como sinônimos. Um objeto de usuário do Instagram representa a conta profissional do usuário do seu app no Instagram.
Caso o usuário do seu app seja um colaborador aceito na mídia de propriedade de outra conta do Instagram, o app poderá ler os comentários nessa mídia, mas não poderá moderá-los. Consulte Obter comentários em mídias colaborativas.
Requisitos
Este guia considera que você leu a Visão geral da plataforma do Instagram e implementou os componentes necessários para usar a API, como um fluxo de login da Meta e um servidor de webhooks para receber notificações.
Você precisará do seguinte:
	API do Instagram com Login Unificado	API do Instagram com o Login do Instagram	API do Instagram com o Login do Facebook

Tokens de acesso
	
Token de acesso do usuário do sistema de integração comercial
	
Token de acesso do usuário do Instagram
	
Token de acesso à Página do Facebook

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
instagram_manage_comments
Para enviar respostas privadas, seu app também precisa de instagram_manage_messages.
	
instagram_business_basic
instagram_business_manage_comments
	
instagram_basic
instagram_manage_comments
pages_read_engagement
Caso uma função tenha sido concedida ao usuário do app na Página conectada à respectiva conta profissional do Instagram por meio do Gerenciador de Negócios, seu app também precisará da seguinte permissão:
ads_management
ads_read

Webhooks
	
comments
live_comments
	
comments
live_comments
	
comments
live_comments
Nível de acesso
Advanced Access se o app atender a contas profissionais do Instagram que você não possui nem gerencia
Acesso padrão se o app atender a contas profissionais do Instagram que você possui ou gerencia e que foram adicionadas ao app no Painel de Apps.
Pontos de extremidade
GET /<IG_MEDIA_ID>/comments – Receber comentários em uma mídia do Instagram
GET /<IG_MEDIA_ID>/ordered_comments – Obter comentários na ordem de exibição do Instagram, o que pode incluir comentários de toda a mídia de um anúncio no Instagram.
GET /<IG_USER_ID>/collaborative_media_comments – Receba comentários e respostas em mídias nas quais o usuário do app é um colaborador aceito (não está disponível para a API do Instagram com Login do Instagram).
GET /<IG_COMMENT_ID>/replies – Receber respostas em comentários do Instagram
POST /<IG_COMMENT_ID>/replies – Responder a comentário do Instagram
POST /<IG_COMMENT_ID> – Ocultar ou exibir um comentário do Instagram
POST /<IG_MEDIA_ID> – Desabilite ou habilite comentários em uma mídia do Instagram.
DELETE /<IG_COMMENT_ID> – Excluir um comentário do Instagram
Obter comentários
Há duas formas de obter comentários em mídias publicadas no Instagram: uma consulta de API ou uma notificação de webhook. A Meta recomenda o uso de webhooks para evitar a limitação de volume.
solicitação de API
Para obter todos os comentários em um objeto de mídia publicado no Instagram, envie uma solicitação GET ao ponto de extremidade /<IG_MEDIA_ID>/comments.
curl -X GET "https://<HOST_URL>/v27.0/<IG_MEDIA_ID>/comments"
Se a mídia for uma publicação que foi promovida ou turbinada como um anúncio, ou a mídia de anúncio desse turbinamento, a resposta incluirá comentários da publicação original e da mídia de anúncio.
Para um anúncio com várias mídias do Instagram, como um anúncio que usa personalização de ativos por posicionamento, use a borda /ordered_comments para obter comentários na mesma ordem em que são exibidos no Instagram. A resposta pode incluir comentários de todas as mídias do Instagram do anúncio. A borda /ordered_comments não está disponível para a API do Instagram com Login do Instagram.
Se o processo for bem-sucedido, o app receberá uma resposta JSON com uma matriz de objetos contendo o ID, o texto e o horário de publicação do comentário.
{
  "data": [
    {
      "timestamp": "2017-08-31T19:16:02+0000",
      "text": "This is awesome!",
      "id": "17870913679156914"
    },
    {
      "timestamp": "2017-08-31T19:16:02+0000",
      "text": "Amazing!",
      "id": "17870913679156914"
    },
    // ... results truncated for brevity
  ]
}

Webhooks
Quando o evento comments ou live_comments é disparado, seu servidor de webhooks recebe uma notificação que inclui o ID da mídia publicada do usuário do seu app, o ID dos comentários nessa mídia e o ID no escopo do Instagram da pessoa que publicou o comentário.
Observação: ao fazer um story do Instagram Live, verifique se o seu servidor pode gerenciar o aumento da carga de notificações disparadas por eventos de webhooks live_comments e diferenciar entre notificações live_comments e comments.
Login do Facebook para Empresas
O payload a seguir será retornado para apps que implementaram o Login do Facebook para Empresas.
[
  {
    "object": "instagram",
    "entry": [
      {
        "id": "<YOUR_APP_USERS_INSTAGRAM_ACCOUNT_ID>",      // ID of your app user's Instagram professional account
        "time": <TIME_META_SENT_THIS_NOTIFICATION>          // Time Meta sent the notification
        "changes": [
          {
            "field": "comments",
            "value": {
              "from": {
                "id": "<INSTAGRAM_USER_SCOPED_ID>",         // Instagram-scoped ID of the Instagram user who made the comment
                "username": "<INSTAGRAM_USER_USERNAME>"     // Username of the Instagram user who made the comment
              }',
              "comment_id": "<COMMENT_ID>",                 // Comment ID of the comment with the mention
              "parent_id": "<PARENT_COMMENT_ID>",           // Parent comment ID, included if the comment was made on a comment
              "text": "<TEXT_ID>",                          // Comment text, included if comment included text
              "media": {
                "id": "<MEDIA_ID>",                             // Media's ID that was commented on
                "ad_id": "<AD_ID>",                             // Ad's ID, included if the comment was on an ad post
                "ad_title": "<AD_TITLE_ID>",                    // Ad's title, included if the comment was on an ad post
                "original_media_id": "<ORIGINAL_MEDIA_ID>",     // Original media's ID, included if the comment was on an ad post
                "media_product_type": "<MEDIA_PRODUCT_ID>"      // Product ID, included if the comment was on a specific product in an ad
              }
            }
          }
        ]
      }
    ]
  }
]
Login de Empresa no Instagram
O payload a seguir será retornado para apps que implementaram o Login do Instagram para Empresas.
[
  {
    "object": "instagram",
    "entry": [
      {
        "id": "<YOUR_APP_USERS_INSTAGRAM_ACCOUNT_ID>",
        "time": <TIME_META_SENT_THIS_NOTIFICATION>

    // Comment or live comment payload
        "field": "comments",
        "value": {
          "id": "<COMMENT_ID>",
          "from": {
            "id": "<INSTAGRAM_SCOPED_USER_ID>",
            "username": "<USERNAME>"
          },
          "text": "<COMMENT_TEXT>",
          "media": {
            "id": "<MEDIA_ID>",
            "media_product_type": "<MEDIA_PRODUCT_TYPE>"
          }
        }
      }
    ]
  }
]
Seu app pode analisar a resposta da API ou a notificação do webhook para encontrar comentários que correspondam aos critérios do usuário e, depois, usar o ID do comentário para responder.
Obter comentários em mídias colaborativas
Caso o usuário do seu app seja um colaborador aceito em mídias de propriedade de outra conta do Instagram, use o endpoint GET /<IG_USER_ID>/collaborative_media_comments para obter os comentários dessas mídias. Os colaboradores só podem ler os comentários. Este ponto de extremidade não está disponível para a API do Instagram com Login do Instagram. Para ver requisitos, parâmetros e exemplos, consulte Comentários de mídia colaborativa.
Como responder a um comentário
Para responder a um comentário, envie uma solicitação POST ao ponto de extremidade /<IG_COMMENT_ID>/replies, sendo <IG_COMMENT_ID> o ID do comentário que você deseja responder, com o parâmetro message definido como o texto da sua mensagem.
Exemplo de solicitação
curl -X POST "https://<HOST_URL>/v27.0/<IG_COMMENT_ID>/replies" \
   -H "Content-Type: application/json" \
   -d '{
         "message":"Thanks for sharing!"
       }'
Caso ela seja bem-sucedida, o app receberá uma resposta JSON com o ID do comentário.
{
  "id": "17873440459141029"
}

Se o usuário do app tiver muitos comentários para responder, será possível fazer uma solicitação única em lote para as respostas.
Próximas etapas
Saiba como enviar uma mensagem para a pessoa que comentou na publicação de mídia do usuário do seu app usando as respostas privadas.
Você achou esta página útil?