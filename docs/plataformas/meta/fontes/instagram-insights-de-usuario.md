---
titulo: "Instagram — IG User Insights (métricas de conta)"
url: https://developers.facebook.com/documentation/instagram-platform/api-reference/instagram-user/insights
capturado_em: 2026-12-28
hash: b4fab75832c712ba
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Esta página foi traduzida do inglês para outro idioma usando IA. O conteúdo traduzido por IA pode conter erros, omissões ou divergências de sentido. Como a tradução automática pode ser imprecisa ou pouco clara, consulte o conteúdo original em inglês desta página para validar as orientações corretas.
Isso foi útil?
Insights sobre a conta no Instagram
Updated: 17 de dez de 2026
Copiar para LLM
Ver como Markdown
Representa as métricas de interação social na conta comercial ou de criador de conteúdo do usuário do seu app no Instagram.
Neste guia, os termos usuário do Instagram e conta do Instagram são usados como sinônimos.
Criação
Esta operação não é compatível.
Leitura
GET /<YOUR_APP_USERS_INSTAGRAM_ACCOUNT_ID>/insights
Retorna insights sobre a conta comercial ou de criador de conteúdo do usuário do app no Instagram.
Requisitos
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
Limitações
Algumas métricas, como active_follower_count, engaged_audience_demographics, follower_count, follower_demographics, follower_demographics_percentage, follows_and_unfollows, online_followers e reached_audience_demographics, não estão disponíveis em contas empresariais ou de criadores de conteúdo do Instagram com menos de 100 seguidores.
As métricas active_follower_count, follower_demographics_percentage, total_views e viewers não estão disponíveis para a API do Instagram com Login do Instagram. As solicitações a eles por meio dessa API retornam um erro.
Os dados de insights da métrica online_followers estão disponíveis apenas para os últimos 30 dias.
Os dados de insights da métrica viewers são mantidos por 200 dias. Consulte a tabela Métricas para ver como a API responde a intervalos que começam mais cedo.
Os dados de insights da métrica active_follower_count estarão disponíveis a partir de 7 de julho de 2026. Consulte a tabela Métricas para ver como a API responde a intervalos anteriores a essa data.
Se os dados de insights solicitados não existirem ou estiverem indisponíveis, a API retornará um conjunto vazio para as métricas individuais, em vez de 0.
As métricas demográficas retornam apenas os 45 melhores desempenhos.
Somente os visualizadores sobre quem tivermos dados demográficos serão usados nos cálculos de métricas desse tipo.
A soma dos valores de métricas demográficas poderá resultar em um valor menor que a contagem de seguidores (confira o item anterior).
Pode haver até 48 horas de atraso nos dados usados para calcular métricas.
Sintaxe da solicitação
GET https://<HOST_URL>/<API_VERSION>/<APP_USERS_INSTAGRAM_ACCOUNT_ID>/insights
  ?metric=<COMMA_SEPARATED_LIST_OF_METRICS>
  &period=<PERIOD>
  &timeframe=<TIMEFRAME>
  &metric_type=<METRIC_TYPE>
  &breakdown=<BREAKDOWN_METRIC>
  &since=<START_TIME>
  &until=<STOP_TIME>
  &access_token=<INSTAGRAM_USER_ACCESS_TOKEN>
Parâmetros do caminho do host
GET https://<HOST_URL>/<API_VERSION>/<APP_USERS_INSTAGRAM_ACCOUNT_ID>/insights
Espaço reservado	Valor

<API_VERSION>
Versão mais recente: v27.0
	
A versão da API que seu app está utilizando ao fazer chamadas para os servidores da Meta. Saiba mais sobre o controle de versões da API.

<APP_USERS_INSTAGRAM_ACCOUNT_ID>
	
Obrigatório. A identificação da conta profissional do Instagram do usuário do seu app.

<HOST_URL>
	
Obrigatório. A identificação da conta profissional do Instagram do usuário do seu app.
Parâmetros
Chave	Valor

access_token
	
Obrigatório. O token de acesso do usuário do app no Facebook ou no Instagram.

breakdown
	
Descreve como desmembrar o conjunto de resultados em subconjuntos.
age, city, country, gender – Detalha as métricas demográficas por faixa etária, cidade, país ou gênero.
contact_button_type – Divide os resultados por componente de perfil no app nativo.
follow_type – Detalha os resultados por seguidores ou não seguidores.
media_product_type – Detalha os resultados por superfície em que os usuários do Instagram veem ou interagem com a mídia do usuário do seu app.

metric
	
Obrigatório. Uma lista separada por vírgulas das métricas que devem ser retornadas.
<COMMA_SEPARATED_LIST_OF_METRICS>

metric_type
	
Designa se você quer as respostas agregadas por período ou como total simples. Consulte Tipo de métrica. <METRIC_TYPE>

period
	
Obrigatório.Agregação de período. <PERIOD>

since
	
Registro de data e hora UNIX indicando o início do intervalo. Consulte Intervalo. <START_TIME>

timeframe
	
Obrigatório para engaged_audience_demographics. Designa o ponto mais antigo onde verificar os dados. Consulte Intervalo de tempo. <TIMEFRAME>

until
	
Registro de data e hora UNIX indicando o fim do intervalo. Consulte Intervalo. <STOP_TIME>
Detalhamento
Se você solicitar metric_type=total_value, também será possível especificar um ou mais detalhamentos, e os resultados serão divididos em conjuntos menores com base no detalhamento especificado. Os valores podem ser os seguintes:
age, city, country, gender – Detalha métricas demográficas, como engaged_audience_demographics, follower_demographics e follower_demographics_percentage, por faixa etária, cidade, país ou gênero. Para follower_demographics_percentage, solicite um desses detalhamentos ou age e gender juntos (breakdown=age,gender).
contact_button_type – Detalha os resultados por componente de interface do usuário do perfil em que os visualizadores tocaram ou clicaram. Estes são os possíveis valores de resposta:
BOOK_NOW
CALL
DIRECTION
EMAIL
INSTANT_EXPERIENCE
TEXT
UNDEFINED
follow_type – Detalha os resultados por seguidores ou não seguidores. Estes são os possíveis valores de resposta:
FOLLOWER
NON_FOLLOWER
UNKNOWN
media_product_type – Detalha os resultados pela superfície em que os visualizadores viram ou interagiram com a mídia do usuário do app. Estes são os possíveis valores de resposta:
AD
STORY
REEL (igual a REELS)
CAROUSEL_CONTAINER e POST como subtipos de FEED
A métrica total_interactions retorna FOLLOWER e NON_FOLLOWER para follow_type, além de POST, REEL, STORY, IGTV, LIVE e AD para media_product_type. Os carrosséis são incluídos em POST.
Consulte a tabela Métricas para determinar as métricas que são compatíveis com um detalhamento. Se você solicitar um detalhamento que não seja compatível com uma métrica, a API retornará um erro. Por isso, tenha cuidado ao solicitar várias métricas em uma única consulta.
Se você solicitar metric_type=time_series, os detalhamentos não serão incluídos na resposta.
Tipo de métrica
Você pode escolher como deseja que os resultados sejam agregados, por período ou total simples (com detalhamentos, caso solicitado). Os valores podem ser os seguintes:
time_series – Instrui a API a agregar os resultados por período. Consulte Período.
total_value – Instrui a API a retornar os resultados como um total simples. Se houver detalhamentos incluídos na solicitação, o conjunto de resultados será dividido por detalhamentos específicos. Consulte Detalhamento.
Algumas métricas, como total_views e follower_demographics_percentage, exigem metric_type=total_value. Se você solicitar essas métricas sem o parâmetro, um erro será retornado.
Período
Informa à API o intervalo de tempo que deve ser usado ao agregar resultados. Compatível somente com métricas relacionadas à interação.
Intervalo de tempo
Informa à API o ponto mais antigo onde verificar dados ao solicitar engaged_audience_demographics. Esse valor substitui os parâmetros since e until.
Intervalo
Atribui registros de data e hora do UNIX aos parâmetros since e until para definir um intervalo. A API incluirá apenas dados criados nesse intervalo (inclusivo). Se você não incluir esses parâmetros, a API fará a verificação das últimas 24 horas.
Para engaged_audience_demographics, o parâmetro timeframe substitui esses valores. Consulte Intervalo de tempo.
Métricas
Métricas de interação

Métrica	Período	Intervalo de tempo	Detalhamento	Tipo de métrica	Descrição

accounts_engaged
	
day
	
N/A
	
N/A
	
total_value
	
O número de contas que interagiram com seu conteúdo, incluindo em anúncios. O conteúdo inclui posts, stories, reels, vídeos e vídeos ao vivo. As interações podem incluir ações como curtidas, salvamentos, comentários, compartilhamentos ou respostas.
Essa métrica é estimada.

active_follower_count
	
day
	
N/A
	
N/A
	
total_value, time_series
	
O número total de seguidores que sua conta teve em cada dia. Com total_value, a API retorna a contagem do último dia do intervalo que tem dados. Diferentemente de follower_count, que contabiliza novos seguidores, essa métrica conta todos os seus seguidores.
Os dados estarão disponíveis a partir de 7 de julho de 2026. Os dias sem dados não têm valor em vez de 0. Se um intervalo não tiver dados, time_series não incluirá essa métrica na resposta, e uma solicitação metric_type=total_value retornará a métrica sem um campo total_value.
Não é retornado se o usuário do Instagram tiver menos de 100 seguidores. Não está disponível para a API do Instagram com Login do Instagram.

comments
	
day
	
N/A
	
media_product_type
	
total_value
	
O número de comentários nos seus posts, reels, vídeos e vídeos ao vivo.
Essa métrica está em desenvolvimento⁠.

engaged_audience_demographics
	
lifetime
	
Um dos itens a seguir:
last_14_days, last_30_days, last_90_days, prev_month, this_month, this_week
	
age,
city,
country,
gender
	
total_value
	
As características demográficas do público engajado, incluindo distribuição por país, cidade e gênero. this_month retorna dados dos últimos 30 dias, e this_week retorna dados dos últimos 7 dias.
Não é compatível com since nem until. Para obter mais informações, consulte Intervalo.
Não retornado se o usuário do Instagram tiver menos de 100 engajamentos durante o período.

Observação: a partir da versão 20.0, os períodos last_14_days, last_30_days, last_90_days e prev_month não serão mais aceitos. Consulte o registro de alterações para obter mais informações.
Recomendado: use follower_demographics_percentage para obter valores mais precisos.

follows_and_unfollows
	
day
	
N/A
	
follow_type
	
total_value
	
O número de contas que seguiram você e o número de contas que deixaram de seguir você ou saíram do Instagram no período selecionado.
Esse valor não é retornado se o usuário do Instagram tiver menos de 100 seguidores.

follower_count
	
day
	
N/A
	
N/A
	
time_series
	
O número de contas do Instagram que começaram a seguir você em cada dia. As contas que deixaram de seguir você não são subtraídas. Para obter o número total de seguidores, use active_follower_count.
Aceita somente dados dos últimos 30 dias, sem incluir o dia atual.
Não é retornado se o usuário do Instagram tiver menos de 100 seguidores.

follower_demographics
	
lifetime
	
Um dos itens a seguir:
last_14_days, last_30_days, last_90_days, prev_month, this_month, this_week
	
age,
city,
country,
gender
	
total_value
	
As características demográficas dos seguidores, incluindo distribuição por país, cidade e gênero.
Não é compatível com since nem until. Para obter mais informações, consulte Intervalo.
Esse valor não é retornado se o usuário do Instagram tiver menos de 100 seguidores.
Recomendado: use follower_demographics_percentage para obter valores mais precisos.

follower_demographics_percentage
	
lifetime
	
N/A
	
Um dos itens a seguir:
age, city, country, gender ou
age e gender juntas
	
total_value
	
A porcentagem de seguidores em cada país ou região, cidade, faixa etária ou gênero, de 0 a 100. As porcentagens de faixa etária e gênero incluem apenas seguidores cujo gênero é masculino ou feminino. A soma das porcentagens referentes ao país ou à região e à cidade pode não corresponder a 100%.
Essa métrica é estimada.
Exige metric_type=total_value e um breakdown. Não é compatível com timeframe, since nem until.
Não é retornado se o usuário do Instagram tiver menos de 100 seguidores. Não está disponível para a API do Instagram com Login do Instagram.

impressionsDescontinuado para v22.0+ e todas as versões em 21 de abril de 2025.
	
day
	
N/A
	
N/A
	
total_value, time_series
	
O número de vezes que posts, stories, reels, vídeos e vídeos ao vivo apareceram na tela, incluindo em anúncios.

likes
	
day
	
N/A
	
media_product_type
	
total_value
	
O número de curtidas nos seus posts, reels e vídeos.

online_followers
	
lifetime
	
N/A
	
N/A
	
N/A
	
O total de seguidores do perfil que estavam online durante o período especificado.
Não é retornado se o usuário do Instagram tiver menos de 100 seguidores.

profile_links_taps
	
day
	
N/A
	
contact_button_type
	
total_value
	
O número de toques no seu endereço comercial ou no botão de chamada, email e texto.

profile_views
	
day
	
N/A
	
N/A
	
total_value
	
O número de vezes que seu perfil foi visitado.

reach
	
day
	
N/A
	
media_product_type, follow_type
	
total_value, time_series
	
O número de contas únicas que viram o conteúdo pelo menos uma vez, inclusive em anúncios. O conteúdo inclui posts, stories, reels, vídeos e vídeos ao vivo. O alcance é diferente das impressões, que podem incluir várias visualizações do conteúdo pelas mesmas contas.
Essa métrica é estimada.
Recomendado: use viewers para obter valores mais precisos.

reached_audience_demographics
	
lifetime
	
Um dos itens a seguir:
this_month, this_week
	
age,
city,
country,
gender
	
total_value
	
As características demográficas do público alcançado, incluindo distribuição por país, cidade e gênero. this_month retorna dados dos últimos 30 dias, e this_week retorna dados dos últimos 7 dias.
Não é compatível com since nem until. Para obter mais informações, consulte Intervalo.
Não retornado se o usuário do Instagram tiver menos de 100 seguidores ou alcançar menos de 100 contas durante o período.

replies
	
day
	
N/A
	
N/A
	
total_value
	
O número de respostas recebidas no seu story, incluindo respostas em texto e reações rápidas.

reposts
	
day
	
N/A
	
N/A
	
total_value
	
É o número de republicações dos seus posts, stories, reels e vídeos.

saves
	
day
	
N/A
	
media_product_type
	
total_value
	
O número de salvamentos dos seus posts, reels e vídeos.

shares
	
day
	
N/A
	
media_product_type
	
total_value
	
O número de compartilhamentos dos seus posts, stories, reels, vídeos e vídeos ao vivo.

total_interactions
	
day
	
N/A
	
media_product_type, follow_type
	
total_value
	
É o número total de interações com posts, stories, reels, vídeos e vídeos ao vivo, incluindo interações em conteúdo turbinado.
Os resultados do detalhamento podem formar um valor menor do que o total. Por exemplo, as interações de contas com status de seguidor desconhecido são incluídas apenas no total. follow_type retorna FOLLOWER e NON_FOLLOWER. media_product_type retorna POST (publicações e carrosséis do feed), REEL, STORY, IGTV, LIVE e AD.

total_views
	
day
	
N/A
	
N/A
	
total_value
	
O número de vezes que o conteúdo foi reproduzido ou exibido no Instagram, além do número de vezes que a publicação cruzada do conteúdo foi visualizada no Facebook. O conteúdo inclui reels, posts, stories, vídeos, vídeos ao vivo e anúncios.
Requer metric_type=total_value. Não está disponível para a API do Instagram com Login do Instagram.

views
	
day
	
N/A
	
follower_type, media_product_type
	
total_value
	
O número de vezes que seu conteúdo foi reproduzido ou mostrado. O conteúdo inclui reels, posts e stories.
Essa métrica está em desenvolvimento⁠.

viewers
	
day
	
N/A
	
N/A
	
total_value, time_series
	
O número de contas da Central de Contas que visualizaram seu conteúdo pelo menos uma vez. O conteúdo inclui reels, posts, stories, vídeos, vídeos ao vivo e anúncios.
Os dados são mantidos por 200 dias. Se o intervalo começar há mais de 200 dias, uma solicitação metric_type=total_value retornará essa métrica sem um campo total_value em vez de uma contagem parcial. Uma solicitação time_series retorna valores apenas para os últimos 200 dias e não inclui essa métrica se todo o intervalo for maior do que 200 dias.
Essa métrica é estimada. Não está disponível para a API do Instagram com Login do Instagram.

website_clicks
	
day
	
N/A
	
N/A
	
total_value
	
O número de vezes que alguém clicou no link para seu site.
Resposta
Um objeto JSON que contém os resultados da sua consulta. Os resultados podem incluir os seguintes dados, com base nas especificações da sua consulta:
{
  "data": [
    {
      "name": "{data}",
      "period": "<PERIOD>",
      "title": "{title}",
      "description": "{description}",
      "total_value": {
        "value": {value},
        "breakdowns": [
          {
            "dimension_keys": [
              "{key-1}",
              "{key-2",
              ...
            ],
            "results": [
              {
                "dimension_values": [
                  "{value-1}",
                  "{value-2}",
                  ...
                ],
                "value": {value},
                "end_time": "{end-time}"
              },
              ...
            ]
          }
        ]
      },
      "id": "{id}"
    }
  ],
  "paging": {
    "previous": "{previous}",
    "next": "{next}"
  }
}
Conteúdo da resposta
Propriedade	Tipo de valor	Descrição

breakdowns
	
Matriz
	
Uma matriz de objetos que descreve os detalhamentos solicitados e os respectivos resultados.
Esse valor só será retornado se metric_type=total_values for solicitado.

data
	
Matriz
	
Uma matriz de objetos que descreve os seus resultados.

description
	
String
	
Descrição da métrica.

dimension_keys
	
Matriz
	
Uma matriz de strings que descreve os detalhamentos solicitados na consulta. É possível usá-la como chaves correspondentes aos valores nos conjuntos de detalhamentos individuais.
Esse valor só será retornado se metric_type=total_values for solicitado.

dimension_values
	
Matriz
	
Uma matriz de strings que descreve valores do conjunto de detalhamentos. É possível mapear os valores para dimension_keys.
Esse valor só será retornado se metric_type=total_values for solicitado.

end_time
	
String
	
Registro de data e hora ISO 8601 com horário e diferença de horas. Por exemplo: 2022-08-01T07:00:00+0000

id
	
String
	
Uma string que descreve os parâmetros de caminho da consulta.

name
	
String
	
Métrica solicitada.

next
	
String
	
URL para recuperar a próxima página de resultados. Para obter mais informações, consulte Resultados paginados.

paging
	
Objeto
	
Um objeto que contém URLs usadas para solicitar o próximo conjunto de resultados. Para obter mais informações, consulte Resultados paginados.

period
	
String
	
Período solicitado.

previous
	
String
	
URL para recuperar a página de resultados anterior. Para obter mais informações, consulte Resultados paginados.

results
	
Matriz
	
Uma matriz de objetos que descreve cada conjunto de detalhamentos.
Esse valor só será retornado se metric_type=total_values for solicitado.

title
	
String
	
Título da métrica.

total_value
	
Objeto
	
Objeto que descreve os valores solicitados de detalhamento (caso tenham sido solicitados detalhamentos).

value
	
Número inteiro
	
Para data.total_value.value, a soma dos valores solicitados da métrica.
Para data.total_value.breakdowns.results.value, a soma dos valores de conjunto de detalhamento. Esse valor só será retornado se metric_type=total_values for solicitado.
Exemplos
Métricas de interação
curl -i -X GET \
  "https://graph.facebook.com/v27.0/17841405822304914/insights?metric=reach&period=day&breakdown=media_product_type&metric_type=total_value&since=1658991600&access_token=EAAOc..."
Resposta
{
  "data": [
    {
      "name": "reach",
      "period": "day",
      "title": "Accounts reached",
      "description": "The number of unique accounts that have seen your content, at least once, including in ads. Content includes posts, stories, reels, videos and live videos. Reach is different from impressions, which may include multiple views of your content by the same accounts. This metric is estimated and in development.",
      "total_value": {
        "value": 224,
        "breakdowns": [
          {
            "dimension_keys": [
              "media_product_type"
            ],
            "results": [
              {
                "dimension_values": [
                  "CAROUSEL_CONTAINER"
                ],
                "value": 100
              },
              {
                "dimension_values": [
                  "POST"
                ],
                "value": 124
              }
            ]
          }
        ]
      },
      "id": "17841405309211844/insights/reach/day"
    }
  ],
  "paging": {
    "previous": "https://graph.face...",
    "next": "https://graph.face..."
  }

Métricas de dados demográficos
curl -i -X GET \
  "https://graph.facebook.com/v27.0/17841405822304914/insights?metric=engaged_audience_demographics&period=lifetime&timeframe=last_90_days&breakdowns=country&metric_type=total_value&access_token=EAAOc..."
Resposta
{
  "data": [
    {
      "name": "engaged_audience_demographics",
      "period": "lifetime",
      "title": "Engaged audience demographics",
      "description": "The demographic characteristics of the engaged audience, including countries, cities and gender distribution.",
      "total_value": {
        "breakdowns": [
          {
            "dimension_keys": [
              "timeframe",
              "country"
            ],
            "results": [
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "AR"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "RU"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "MA"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "LA"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "IQ"
                ],
                "value": 2
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "MX"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "FR"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "ES"
                ],
                "value": 3
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "NL"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "TR"
                ],
                "value": 1
              },
              {
                "dimension_values": [
                  "LAST_90_DAYS",
                  "US"
                ],
                "value": 7
              }
            ]
          }
        ]
      },
      "id": "17841401130346306/insights/engaged_audience_demographics/lifetime"
    }
  ]
}

Atualização
Esta operação não é compatível.
Exclusão
Esta operação não é compatível.
Você achou esta página útil?