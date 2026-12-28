---
titulo: "TikTok API Scopes — lista de escopos disponíveis (LACUNA 05/08/2026: página é tabela; abaixo do piso de conteúdo útil do capturador)"
url: https://developers.tiktok.com/doc/tiktok-api-scopes
capturado_em: 2026-12-28
hash: d59aa8cba698c22b
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Scopes Reference
Topic	Scope	Definition	User Display	Target APIs
music	discovery.cml.read	Read popular tracks from TikTok's Commercial Music Library, including track details and audio previews, to let users choose music for their posts.	TikTok would like to show you popular tracks from TikTok's Commercial Music Library and play previews of them, so you can choose music to add to your posts.	
Get Popular Tracks from Commercial Music Library

Local Service	local.product.manage	Create and manage the product listing.	Create and manage the product listing.	

local.shop.manage	Create and manage the local shops.	Create and manage the local shops.	

local.voucher.manage	Validate and redeem the voucher.	Validate and redeem the voucher.	

minis	minis.public.upsert	允许应用通过 OpenAPI 创建或上传 Minis 元数据及代码包。	允许应用创建或上传 Minis 信息及代码包到 TikTok。	

Portability	portability.activity.ongoing	Make ongoing requests for activity data on the user's behalf	Export copies of your activity data	

portability.activity.single	Make a single request for activity data on the user's behalf	Export a copy of your activity data	

portability.all.ongoing	Make ongoing requests for all available data on the user's behalf	Export copies of your full user data archive	

portability.all.single	Make a single request for all available data on the user's behalf	Export a copy of your full user data archive	

portability.directmessages.ongoing	Make ongoing requests for direct message data on the user's behalf	Export copies of your direct message data	

portability.directmessages.single	Make a single request for direct message data on the user's behalf	Export a copy of your direct message data	

portability.postsandprofile.ongoing	Make ongoing requests for posts and profile data on the user's behalf	Export copies of your posts and profile data	

portability.postsandprofile.single	Make a single request for posts and profile data on the user's behalf	Export a copy of your posts and profile data	

research_adlib	research.adlib.basic	Access to public commercial data for research purposes	Access to public commercial data for research purposes	

research	research.data.basic	Access to TikTok public data for research purposes	Access to TikTok public data for research purposes	

Research API	research.data.u18eu	Allow access to data from European users under 18, and all other public data, for research purposes	Allow access to data from European users under 18, and all other public data, for research purposes	

Research VRA	research.data.vra	Access to provisioned data for vetted researchers.	Access to provisioned data for vetted researchers.	

LIVE	smb.creator_data.read	Allows the app to read daily statistics for partner creators within the authorized scope.	Allows the app to read daily statistics for partner creators within the authorized scope.	

smb.partner_event.write	Allows the app to report partner events in batches on behalf of authorized partners.	Allows the app to report partner events in batches on behalf of authorized partners.	

user	user.info.basic	Read a user's profile info (open id, avatar, display name ...)	Read your profile info (avatar, display name)	
User Info

user.info.profile	Read access to profile_web_link, profile_deep_link, bio_description, is_verified.	Read your additional profile information, such as bio description, profile link, and account verification status	
User Info

user.info.stats	Read access to a user's statistical data, such as likes count, follower count, following count, and video count	Read your profile engagement statistics, such as like count, follower count, following count, and video count	
User Info

video	video.collab	Allows the app to create and manage collaboration invitations on the authorized user's videos.	Invite collaborators to your videos and manage video collaborations on your behalf.	

video.list	Read a user's public videos on TikTok	Read your public videos on TikTok	
Query Videos
List Videos

video.manage	Allows an authorized app to inspect editable post elements, edit published posts, check edit status, and delete published posts owned by the TikTok user.	TikTok would like to view, edit and delete any post on your TikTok account, including posts created in TikTok or through other apps. Deleted posts can be restored in TikTok within 30 days.	

video.publish	Directly post content to a user's TikTok profile.	Post content to TikTok.	
Get Post Status
Post a Video Directly

video.upload	Share content to creator's account as a draft to further edit and post in TikTok.	Share content as a draft to your TikTok account.	
Get Post Status
Share Video API
Upload a Video as a Draft