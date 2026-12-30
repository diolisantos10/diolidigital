---
titulo: "WhatsApp Cloud API — webhooks (eventos de mensagem e status)"
url: https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview
capturado_em: 2026-12-30
hash: 0b533789fa70a368
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Esta página foi traduzida do inglês para outro idioma usando IA. O conteúdo traduzido por IA pode conter erros, omissões ou divergências de sentido. Como a tradução automática pode ser imprecisa ou pouco clara, consulte o conteúdo original em inglês desta página para validar as orientações corretas.
Isso foi útil?
webhooks do WhatsApp
Updated: 4 de dez de 2026
Copiar para LLM
Ver como Markdown
Este documento descreve os webhooks e como eles são usados pela Plataforma do WhatsApp Business.
Os webhooks são pedidos HTTP com payload JSON que os servidores da Meta enviam para um servidor indicado por você. A Plataforma do WhatsApp Business usa webhooks para informar você sobre mensagens recebidas, o status de mensagens enviadas, eventos de ligações e outras informações importantes, como alterações no status da conta, atualizações de recursos de mensagens e mudanças nas pontuações de qualidade de modelos.
Por exemplo, este é um webhook que descreve uma mensagem enviada por um usuário do WhatsApp para uma empresa:
{
  "object": "whatsapp_business_account",
  "entry": [
    {
      "id": "102290129340398",
      "changes": [
        {
          "value": {
            "messaging_product": "whatsapp",
            "metadata": {
              "display_phone_number": "15550783881",
              "phone_number_id": "106540352242922"
            },
            "contacts": [
              {
                "profile": {
                  "name": "Sheena Nelson"
                },
                "wa_id": "16505551234",
                "user_id": "US.13491208655302741918"
              }
            ],
            "messages": [
              {
                "from": "16505551234",
                "from_user_id": "US.13491208655302741918",
                "id": "wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=",
                "timestamp": "1749416383",
                "type": "text",
                "text": {
                  "body": "Does it come in another color?"
                }
              }
            ]
          },
          "field": "messages"
        }
      ]
    }
  ]
}

Os webhooks de mensagens também identificam o usuário do WhatsApp pelo número de identificação do usuário no escopo da empresa (BSUID), em campos como user_id e from_user_id acima. Se o usuário tiver adotado um nome de usuário, os campos de número de telefone como wa_id e from poderão ser omitidos. Por isso, use o BSUID para identificar os usuários.
Como criar um ponto de extremidade de webhook
Para receber webhooks, é preciso criar e configurar um endpoint de webhook. Para criar seu próprio endpoint, consulte o documento Como criar um endpoint de webhook.
Caso você ainda não queira criar seu próprio endpoint, é possível criar um endpoint de webhook de teste que registra os payload do webhook no console. No entanto, antes de usar o app em ambiente de produção, você precisa criar seu próprio endpoint.
Permissões
Você precisa das seguintes permissões para receber webhooks:
whatsapp_business_messaging: para webhooks de mensagens e ligações
whatsapp_business_management: para todos os outros webhooks
Caso você seja um desenvolvedor direto, utilize o usuário do sistema para conceder essas permissões ao app ao gerar o token do sistema.
Caso seja um parceiro e precise dessas permissões para fornecer serviços adequados aos clientes, você deverá receber aprovação para acesso avançado às permissões por meio da Análise do App. Depois disso, os clientes comerciais poderão conceder essas permissões ao seu app durante a integração.
Campos
Depois de criar e configurar seu endpoint de webhook (ou de configurar um endpoint de webhook de teste), use o painel Painel de Apps > WhatsApp > Configuração para assinar campos específicos de webhook.
Se você criou o app usando o caso de uso Conecte-se com clientes por meio do WhatsApp, navegue até Painel de Apps > Casos de uso > Personalizar > Configuração.
Nome do campo	Descrição

account_alerts
	
O webhook account_alerts notifica você sobre alterações no limite de mensagens, perfil empresarial e status da conta comercial oficial de um número de telefone comercial.

account_review_update
	
O webhook account_review_update envia uma notificação quando uma conta do WhatsApp associada à sua conta de mensagens é analisada em relação às nossas diretrizes de política. A notificação será entregue na conta de mensagens, e entry.id será a identificação dessa conta.

account_update
	
O webhook account_update é entregue na sua conta de mensagens e notifica sobre alterações no envio da verificação da empresa conduzida pelo parceiro da conta do WhatsApp associada, na qualificação para a taxa internacional de autenticação da conta de mensagens ou no ponto comercial principal da conta do WhatsApp, quando a conta de mensagens é compartilhada com um Parceiro de soluções, em caso de violações de políticas ou termos, desligamento, reconexão ou quando a conta de mensagens é excluída.

automatic_events
	
O webhook automatic_events envia uma notificação quando detectamos um evento de compra ou lead em uma conversa entre você e um usuário do WhatsApp que entrou em contato por meio do seu anúncio de clique para o WhatsApp, se você tiver aceitado a geração de relatórios de Eventos automáticos.

business_capability_update
	
O webhook business_capability_update envia uma notificação sobre as alterações de capacidade do portfólio empresarial ou da hierarquia da conta do WhatsApp, como limites de mensagens, números de telefone e assim por diante. Você recebe essas notificações por meio da conta de mensagens associada, que contém a assinatura do webhook.

ligações
	
O webhook ligações envia notificações sobre eventos de ligações iniciadas pelo usuário e de ligações iniciadas pela empresa, como quando uma ligação é conectada ou encerrada.

history
	
O webhook history é usado para sincronizar o histórico de conversas do app WhatsApp Business de um cliente empresarial integrado por um provedor de soluções.

message_template_components_update
	
O webhook message_template_components_update notifica você sobre as alterações nos componentes de um modelo.

message_template_optimization_spec_update
	
O webhook message_template_optimization_spec_update envia uma notificação quando uma edição muda o preço de um modelo, incluindo alternâncias entre preços da tabela de tarifas e um preço máximo.

message_template_quality_update
	
O webhook message_template_quality_update notifica você sobre alterações na pontuação de qualidade de um modelo.

message_template_status_update
	
O webhook message_template_status_update notifica você sobre as alterações no status de um modelo existente.

messages
	
O webhook messages descreve as mensagens enviadas de um usuário do WhatsApp para uma empresa, bem como o status das mensagens enviadas por uma empresa para um usuário do WhatsApp.

partner_solutions
	
O webhook partner_solutions descreve as alterações no status de uma solução multiparceiro.

payment_configuration_update
	
O webhook payment_configuration_update envia uma notificação sobre as alterações nas configurações de pagamento da API de Pagamentos Índia e da API de Pagamentos Brasil.

phone_number_name_update
	
O webhook phone_number_name_update notifica você sobre os resultados da verificação do nome de exibição do número de telefone comercial.

phone_number_quality_update
	
O webhook phone_number_quality_update fornece notificações sobre as alterações de nível de taxa de transferência de dados de um número de telefone comercial.

security
	
O webhook security notifica você sobre alterações nas configurações de segurança de um número de telefone comercial.

smb_app_state_sync
	
O webhook smb_app_state_sync é usado para sincronizar contatos de usuários do app WhatsApp Business que foram integrados por meio de um provedor de soluções.

smb_message_echoes
	
O webhook smb_message_echoes avisa você sobre as mensagens enviadas por meio do app WhatsApp Business ou um dispositivo adicional ("conectado") por um cliente empresarial que fez a integração com a API de Nuvem por meio de um provedor de soluções.

template_category_update
	
O webhook template_category_update envia uma notificação sobre as alterações à categoria do modelo.

user_preferences
	
O webhook user_preferences notifica você sobre as alterações nas preferências de mensagens de marketing de um usuário do WhatsApp.
Como substituir webhooks
Você pode usar um endpoint de webhook alternativo para alguns campos de webhooks na sua conta de mensagens ou número de telefone comercial. Um endpoint alternativo pode ser útil para fins de teste ou se você for um parceiro e quiser usar endpoints de webhook únicos para cada um dos seus clientes integrados.
Consulte o documento Substituições de webhook para saber como substituir webhooks.
Tamanho da carga
Os payload de webhook podem ter até 3 MB.
Falha na entrega do webhook
Se uma solicitação de webhook para seu endpoint receber um código de status HTTP diferente de 200 ou se o webhook não puder ser entregue por outro motivo, a Meta fará novas tentativas de entrega com frequência decrescente até que a solicitação seja concluída com sucesso por até 7 dias.
Essas tentativas serão enviadas a todos os apps que assinaram os webhooks (e os campos relacionados) na conta de mensagens. Essas novas tentativas podem fazer com que as notificações de webhook sejam duplicadas.
Registros de data e hora do webhook e ordem de entrega
O valor timestamp em um webhook de mensagens é o horário Unix do evento, ou seja, quando o usuário do WhatsApp enviou a mensagem ou quando o status da mensagem foi alterado.
Os webhooks podem atrasar ou chegar fora de ordem.
Mostrar horários de eventos
Para mostrar aos seus usuários a hora e a ordem das mensagens e status, use o valor timestamp, e não a hora que seu ponto de extremidade recebeu o webhook.
O valor timestamp tem uma resolução de um segundo. Dois eventos no mesmo segundo têm o mesmo valor, então timestamp sozinho não dá a ordem.
Não use timestamp sozinho para definir o status atual de uma mensagem. Use as regras de progressão de status abaixo.
Mantém a progressão de status
O status de uma mensagem de voz muda de sent para delivered, depois para read e, por fim, para played. Para cada mensagem e destinatário, mantenha o status que está mais avançado na progressão de status. Não permita que um webhook atrasado reverta o status para um anterior.
Todos os participantes de uma mensagem de grupo compartilham uma mensagem id. Use recipient_participant_user_id para manter uma progressão de status separada para cada participante. recipient_participant_id é omitido quando um participante adotou um nome de usuário, e seu número de telefone está indisponível.
O status failed indica falha no envio ou na entrega. Não substitua por um status sent tardio.
Confira a referência de webhook de mensagens de status para cada status.
TLS mútuo
Os webhooks são compatíveis com o protocolo TLS mútuo (mTLS) para aumentar a segurança. Para saber como habilitar e usar o mTLS, consulte o documento mTLS para webhooks da Graph API.
Endereços IP
É possível receber endereços IP dos servidores de webhook da Meta executando este comando no seu terminal:
whois -h whois.radb.net — '-i origin AS32934' | grep '^route' | awk '{print $2}' | sort
Também é possível usar o feed geográfico para baixar um arquivo CSV⁠ com a lista de endereços IP da Meta.
No entanto, a Meta muda os endereços IP com frequência. Por isso, para não precisar gerar novamente sua lista de endereços IP permitidos, considere usar o mTLS.
Solução de problemas
Se você não estiver recebendo webhooks:
Verifique se o seu ponto de extremidade está aceitando solicitações.
Envie um payload de teste ao endpoint pelo painel Painel de Apps > WhatsApp > Configurações.
Verifique se o app está no modo Publicado. Alguns webhooks não serão enviados se o app estiver no modo Desenvolvimento.
Use nosso endpoint do webhook de teste. Se o ponto de extremidade de teste estiver processando cargas de webhook e exibindo-as no console, o problema provavelmente está no código do seu ponto de extremidade.
Saiba mais
Consulte o post de blog do WhatsApp Business Como usar o Node.js para implementar webhooks⁠.
Você achou esta página útil?