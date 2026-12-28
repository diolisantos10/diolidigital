---
titulo: "Content Posting API — Query Creator Info (/v2/post/publish/creator_info/query/: opções de privacidade, toggles e cota diária do criador)"
url: https://developers.tiktok.com/doc/content-posting-api-reference-query-creator-info
capturado_em: 2026-12-28
hash: c5bebe496ad16684
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 16, 2026
Query Creator Info

Retrieves the profile and posting permissions of the TikTok user who authorized your app. Before a direct post, call this endpoint and use the returned values to render your app's export page: the account the content is posted to, the available privacy levels, and the interaction settings. For the export page requirements, see the Content Sharing Guidelines.

Endpoint

HTTP URL

	

https://open.tiktokapis.com/v2/post/publish/creator_info/query/

HTTP method

	

POST

Scopes

	

video.publish

Content type

	

application/json; charset=UTF-8

Rate limit

Each user access token is limited to 20 requests per minute.

Request
Headers

Field

	

Type

	

Description

	

Required

	

Example

Authorization

	

string

	

The user access token, prefixed with Bearer.

	

Yes

	

Bearer act.example12345Example12345Example

Content-Type

	

string

	

The media type of the request body.

	

Yes

	

application/json; charset=UTF-8

Request body

This endpoint takes no request body.

Request example
curl --location --request POST 'https://open.tiktokapis.com/v2/post/publish/creator_info/query/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8'

Replace ACCESS_TOKEN with the user access token of the TikTok user who authorized your app.

Response
Response body

Field

	

Type

	

Description

data

	

CreatorInfo

	

The creator's profile and posting permissions.

error

	

ErrorStruct

	

The error object. error.code is ok on success.

CreatorInfo

Field

	

Type

	

Description

creator_avatar_url

	

string

	

The URL of the creator's avatar. The URL expires after 2 hours.

creator_username

	

string

	

The creator's unique TikTok ID.

creator_nickname

	

string

	

The creator's nickname.

privacy_level_options

	

list<string>

	

The privacy levels available to this creator. For a public account, one or more of:
• PUBLIC_TO_EVERYONE
• MUTUAL_FOLLOW_FRIENDS
• SELF_ONLY
For a private account, one or more of:
• FOLLOWER_OF_CREATOR
• MUTUAL_FOLLOW_FRIENDS
• SELF_ONLY

comment_disabled

	

Boolean

	

true if the creator has set comment interaction to No one in their privacy settings; false otherwise.

duet_disabled

	

Boolean

	

true if the creator's account is private or the creator has set Duet interaction to No one; false otherwise. Ignore this field if your app sends only photos.

stitch_disabled

	

Boolean

	

true if the creator's account is private or the creator has set Stitch interaction to No one; false otherwise. Ignore this field if your app sends only photos.

max_video_post_duration_sec

	

int32

	

The longest video this creator can post, in seconds. Creators have different maximum durations. Use this value to stop the user from posting a video that is too long. Ignore this field if your app sends only photos.

ErrorStruct

Field

	

Type

	

Description

code

	

string

	

The error code. ok indicates success. Any other value means the request failed. See Error codes.

message

	

string

	

A human-readable description of the error.

log_id

	

string

	

The unique identifier for the request. Include this value when contacting support.

Response example
{
  "data": {
    "creator_avatar_url": "https://example.com/avatar.jpeg",
    "creator_username": "example_creator",
    "creator_nickname": "Example Creator",
    "privacy_level_options": ["PUBLIC_TO_EVERYONE", "MUTUAL_FOLLOW_FRIENDS", "SELF_ONLY"],
    "comment_disabled": false,
    "duet_disabled": false,
    "stitch_disabled": true,
    "max_video_post_duration_sec": 300
  },
  "error": {
    "code": "ok",
    "message": "",
    "log_id": "202508010000000000000000000000000"
  }
}
Error codes

Some errors return HTTP status 200 with an error code in the body. Always check error.code.

HTTP status

	

Error code

	

Description

	

Resolution

200

	

reached_active_user_cap

	

Your app has reached its daily quota of active publishing users.

	

Retry the next day.

200

	

spam_risk_too_many_posts

	

The user has reached the daily cap for posts made through the API.

	

Ask the user to try again later.

200

	

spam_risk_user_banned_from_posting

	

The user is banned from making new posts.

	

Don't retry.

401

	

access_token_invalid

	

The access token is invalid or has expired.

	

Refresh the access token and retry.

401

	

scope_not_authorized

	

The access token doesn't carry the user's grant of the video.publish scope.

	

Ask the user to authorize the video.publish scope, then retry.

429

	

rate_limit_exceeded

	

The request exceeds the rate limit.

	

Wait until the limit resets, then retry.

5xx

	

N/A

	

A TikTok server or network error occurred.

	

Retry later.

Related
Post Content Directly to TikTok
Content Sharing Guidelines
Post a Video Directly
Post or Upload Photos
On this page
Endpoint
Rate limit
Request
Headers
Request body
Request example
Response
Response body
CreatorInfo
ErrorStruct
Response example
Error codes
Related