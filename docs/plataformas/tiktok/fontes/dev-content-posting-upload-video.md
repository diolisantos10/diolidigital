---
titulo: "Content Posting API — Initialize Video Upload (/v2/post/publish/inbox/video/init/, 6 req/min por token)"
url: https://developers.tiktok.com/doc/content-posting-api-reference-upload-video
capturado_em: 2026-12-31
hash: 5d9f36d018a276ab
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 16, 2026
Upload a Video as a Draft

Initializes an upload of a video to the TikTok account of the user who authorized your app, without posting it. TikTok sends the user an inbox notification, and the user finishes and posts the video in TikTok's editing flow. If you initialize with FILE_UPLOAD, send the file to the returned upload_url with Send a Video File to TikTok.

Endpoint

HTTP URL

	

https://open.tiktokapis.com/v2/post/publish/inbox/video/init/

HTTP method

	

POST

Scopes

	

video.upload

Content type

	

application/json; charset=UTF-8

Rate limit

Each user access token is limited to 6 requests per minute.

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

Field

	

Type

	

Description

	

Required

	

Example

source_info

	

SourceInfo

	

How TikTok gets the video file.

	

Yes

	

See SourceInfo.

SourceInfo

Field

	

Type

	

Description

	

Required

	

Example

source

	

string

	

How TikTok gets the video. One of:
• FILE_UPLOAD: You send the file to the returned upload_url.
• PULL_FROM_URL: TikTok downloads the file from video_url.

	

Yes

	

FILE_UPLOAD

video_size

	

int64

	

Required when source is FILE_UPLOAD. The size of the video file in bytes.

	

Conditional

	

50000123

chunk_size

	

int64

	

Required when source is FILE_UPLOAD. The size of each chunk in bytes.

	

Conditional

	

10000000

total_chunk_count

	

int64

	

Required when source is FILE_UPLOAD. The total number of chunks.

	

Conditional

	

5

video_url

	

string

	

Required when source is PULL_FROM_URL. The URL TikTok downloads the video from. The URL's domain or URL prefix must already be verified for your app.

	

Conditional

	

https://example.verified.domain.com/example_video.mp4

Request example: FILE_UPLOAD
curl --location 'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data '{
  "source_info": {
    "source": "FILE_UPLOAD",
    "video_size": 50000123,
    "chunk_size": 10000000,
    "total_chunk_count": 5
  }
}'

Replace ACCESS_TOKEN with the user access token of the TikTok user who authorized your app.

Request example: PULL_FROM_URL
curl --location 'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data '{
  "source_info": {
    "source": "PULL_FROM_URL",
    "video_url": "https://example.verified.domain.com/example_video.mp4"
  }
}'

Replace ACCESS_TOKEN with the user access token of the TikTok user who authorized your app.

Response
Response body

Field

	

Type

	

Description

data

	

PublishInitData

	

The identifiers for this upload.

error

	

ErrorStruct

	

The error object. error.code is ok on success.

PublishInitData

Field

	

Type

	

Description

publish_id

	

string

	

The ID of this upload. Pass it to Get Post Status to track the upload. Maximum length: 64 characters.

upload_url

	

string

	

The URL to send the video file to. Returned only when source is FILE_UPLOAD. Valid for 1 hour after it's issued, so the upload must finish in that time. Maximum length: 256 characters.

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
    "publish_id": "v_inbox_file~v2.123456789",
    "upload_url": "https://open-upload.tiktokapis.com/video/?upload_id=67890&upload_token=Xza123"
  },
  "error": {
    "code": "ok",
    "message": "",
    "log_id": "202508010000000000000000000000000"
  }
}
Error codes

HTTP status

	

Error code

	

Description

	

Resolution

400

	

invalid_param

	

A parameter is missing or invalid.

	

Check error.message for the parameter, correct it, and retry.

401

	

access_token_invalid

	

The access token is invalid or has expired.

	

Refresh the access token and retry.

401

	

scope_not_authorized

	

The access token doesn't carry the user's grant of the video.upload scope.

	

Ask the user to authorize the video.upload scope, then retry.

403

	

spam_risk_too_many_pending_share

	

The user has reached the cap on pending uploads. To reduce spam, a user can have at most 5 uploads in any 24-hour period that they haven't yet posted.

	

Ask the user to post or discard their pending drafts in TikTok, then retry.

403

	

spam_risk_user_banned_from_posting

	

The user is banned from making new posts.

	

Don't retry.

403

	

url_ownership_unverified

	

source is PULL_FROM_URL, but the domain or URL prefix of video_url isn't verified for your app.

	

Verify the URL's domain or prefix, then retry.

429

	

rate_limit_exceeded

	

The request exceeds the rate limit.

	

Wait until the limit resets, then retry.

5xx

	

N/A

	

A TikTok server or network error occurred.

	

Retry later.

Related
Upload Content as a Draft
Send a Video File to TikTok
Content Posting API Media Requirements
Content Posting API Error Handling
On this page
Endpoint
Rate limit
Request
Headers
Request body
SourceInfo
Request example: FILE_UPLOAD
Request example: PULL_FROM_URL
Response
Response body
PublishInitData
ErrorStruct
Response example
Error codes
Related