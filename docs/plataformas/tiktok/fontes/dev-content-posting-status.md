---
titulo: "Content Posting API — Get Post Status (/v2/post/publish/status/fetch/ e códigos de erro)"
url: https://developers.tiktok.com/doc/content-posting-api-reference-get-video-status
capturado_em: 2026-12-29
hash: bda61aceb3887446
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 16, 2026
Get Post Status

Retrieves the status of a post or upload that you started with the Content Posting API. Pass the publish_id returned when you initialized the post. To be notified of status changes instead of polling, see Track Post Status.

Endpoint

HTTP URL

	

https://open.tiktokapis.com/v2/post/publish/status/fetch/

HTTP method

	

POST

Scopes

	

video.publish, video.upload

Content type

	

application/json; charset=UTF-8

Rate limit

Each user access token is limited to 30 requests per minute.

Request
Headers

Field

	

Type

	

Description

	

Required

	

Example

Authorization

	

string

	

The user access token used to initialize the post, prefixed with Bearer.

	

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

publish_id

	

string

	

The ID returned when you initialized the post or upload.

	

Yes

	

v_pub_url~v2.123456789

Request example
curl --location 'https://open.tiktokapis.com/v2/post/publish/status/fetch/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data '{
  "publish_id": "PUBLISH_ID"
}'

Replace the following:

ACCESS_TOKEN: the user access token used to initialize the post.
PUBLISH_ID: the publish_id returned when you initialized the post.
Response
Response body

Field

	

Type

	

Description

data

	

PostStatus

	

The status of the post.

error

	

ErrorStruct

	

The error object. error.code is ok on success.

PostStatus

Field

	

Type

	

Description

status

	

string

	

The status of the post. One of:
• PROCESSING_UPLOAD: TikTok is receiving the file. Returned only for FILE_UPLOAD.
• PROCESSING_DOWNLOAD: TikTok is downloading the file from the URL. Returned only for PULL_FROM_URL.
• SEND_TO_USER_INBOX: TikTok has sent the user an inbox notification to finish the draft in TikTok's editing flow. Returned only for uploads.
• PUBLISH_COMPLETE: For a direct post, the content is posted. For an upload, the user has opened the notification and posted the content.
• FAILED: The process failed. See fail_reason.

fail_reason

	

string

	

The reason the post failed. Returned only when status is FAILED. See Fail reasons.

publicaly_available_post_id

	

list<int64>

	

The IDs of the published posts. Returned only after the post is published for public viewing and has passed TikTok's moderation. A user can create more than one post from one uploaded draft.

uploaded_bytes

	

int64

	

The number of bytes TikTok has received. Returned only for FILE_UPLOAD.

downloaded_bytes

	

int64

	

The number of bytes TikTok has downloaded. Returned only for PULL_FROM_URL.

Fail reasons

fail_reason and the post.publish.failed webhook return one of the following values:

Value

	

Description

	

Resolution

auth_removed

	

The user removed your app's access while the file was being transferred, so the post was stopped.

	

Don't retry.

duration_check_failed

	

The video doesn't meet the duration requirements.

	

Check the video requirements.

file_format_check_failed

	

The media format isn't supported.

	

Check the media requirements.

frame_rate_check_failed

	

The video's frame rate isn't supported.

	

Check the video requirements.

internal

	

Part of the TikTok server is unavailable.

	

Retry.

photo_pull_failed

	

TikTok couldn't download the photo, because of a connection error or because the download didn't finish within 1 hour.

	

Check that the URL is publicly accessible and not bandwidth-limited. If the URL is valid, retry.

picture_size_check_failed

	

The picture size isn't supported.

	

Check the media requirements.

publish_cancelled

	

You canceled the download.

	

No action needed.

spam_risk

	

TikTok's Trust and Safety team determined that the request is risky.

	

Don't retry.

spam_risk_text

	

TikTok's Trust and Safety team determined that the description text is risky or spam.

	

Don't retry.

spam_risk_too_many_posts

	

The user has made too many posts through the API in the last 24 hours.

	

Ask the user to post from the TikTok app instead.

spam_risk_user_banned_from_posting

	

TikTok's Trust and Safety team has banned the user from making new posts.

	

Don't retry.

video_pull_failed

	

TikTok couldn't download the video, because of a connection error or because the download didn't finish within 1 hour.

	

Check that the URL is publicly accessible and not bandwidth-limited. If the URL is valid, retry.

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
    "status": "FAILED",
    "fail_reason": "picture_size_check_failed",
    "publicaly_available_post_id": [],
    "uploaded_bytes": 10000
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

	

invalid_publish_id

	

The publish_id doesn't exist.

	

Check the publish_id and retry.

400

	

token_not_authorized_for_specified_publish_id

	

The access token isn't authorized for this publish_id.

	

Use the access token of the user who initialized the post.

401

	

access_token_invalid

	

The access token is invalid or has expired.

	

Refresh the access token and retry.

401

	

scope_not_authorized

	

The access token doesn't carry the user's grant of the video.upload or video.publish scope.

	

Ask the user to authorize the scope you used to initialize the post, then retry.

429

	

rate_limit_exceeded

	

The request exceeds the rate limit.

	

Wait until the limit resets, then retry.

5xx

	

internal_error

	

A TikTok server or network error occurred.

	

Retry later.

Related
Track Post Status
Cancel a Pull from URL Task
Content Posting API Error Handling
On this page
Endpoint
Rate limit
Request
Headers
Request body
Request example
Response
Response body
PostStatus
Fail reasons
ErrorStruct
Response example
Error codes
Related