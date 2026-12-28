---
titulo: "Content Posting API — Direct Post (creator_info, init, privacidade, disclosure comercial)"
url: https://developers.tiktok.com/doc/content-posting-api-reference-direct-post
capturado_em: 2026-12-28
hash: b243d7f77bd6fd54
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 22, 2026
Post a Video Directly

Initializes a direct post of a video to the TikTok account of the user who authorized your app. Before you call this endpoint, query creator info and get the user's explicit consent to post. If you initialize with FILE_UPLOAD, send the file to the returned upload_url with Send a Video File to TikTok.

Endpoint

HTTP URL

	

https://open.tiktokapis.com/v2/post/publish/video/init/

HTTP method

	

POST

Scopes

	

video.publish. Requests that include post_info.collab also require video.collab.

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

post_info

	

PostInfo

	

The post's caption, privacy level, and interaction settings.

	

Yes

	

See PostInfo.

source_info

	

SourceInfo

	

How TikTok gets the video file.

	

Yes

	

See SourceInfo.

PostInfo

Field

	

Type

	

Description

	

Required

	

Example

privacy_level

	

string

	

The privacy level of the post. Must be one of the privacy_level_options returned by Query Creator Info. One of:
• PUBLIC_TO_EVERYONE: Visible to everyone.
• MUTUAL_FOLLOW_FRIENDS: Visible to accounts that follow each other.
• FOLLOWER_OF_CREATOR: Visible to the creator's followers.
• SELF_ONLY: Visible only to the creator.

	

Yes

	

MUTUAL_FOLLOW_FRIENDS

title

	

string

	

The video caption. Hashtags (#) and mentions (@) are recognized when separated by spaces or line breaks. Maximum: 2,200 UTF-16 runes. If omitted, the post has no caption.

	

No

	

this will be a funny #cat video on your @tiktok #fyp

disable_duet

	

Boolean

	

If true, other TikTok users can't make Duets with the post. If false, the creator's own setting applies. TikTok always disables Duets for private accounts and for creators who set Duet permission to No one.

	

No

	

false

disable_stitch

	

Boolean

	

If true, other TikTok users can't make Stitches with the post. If false, the creator's own setting applies. TikTok always disables Stitches for private accounts and for creators who set Stitch permission to No one.

	

No

	

false

disable_comment

	

Boolean

	

If true, other TikTok users can't comment on the post. If false, the creator's own setting applies. TikTok always disables comments for creators who set comment permission to No one.

	

No

	

true

video_cover_timestamp_ms

	

int32

	

The frame to use as the video cover, in milliseconds from the start of the video. If omitted or invalid, TikTok uses the first frame.

	

No

	

1000

brand_content_toggle

	

Boolean

	

If true, the video is labeled as a paid partnership that promotes a third-party business. If false, it isn't.

	

Yes

	

false

brand_organic_toggle

	

Boolean

	

If true, the video is labeled as promoting the creator's own business. If false, it isn't.

	

Yes

	

false

is_aigc

	

Boolean

	

If true, the video is labeled Creator labeled as AI-generated in its description. If false, it isn't.

	

No

	

false

music_sound_info

	

MusicSoundInfo

	

The track to add to the video, from the Commercial Music Library.

	

No

	

See MusicSoundInfo.

collab

	

CollabInfo

	

Invites other creators to collaborate on the video. Set privacy_level to PUBLIC_TO_EVERYONE when you include this object.

	

No

	

{"invitee_username":["creator_a","creator_b"]}

MusicSoundInfo

Field

	

Type

	

Description

	

Required

	

Example

music_sound_id

	

string

	

The ID of the song clip to add. Pass a song_clip_id returned by Get Popular Tracks.

	

Yes

	

7584037896080918529

CollabInfo

Field

	

Type

	

Description

	

Required

	

Example

invitee_username

	

list<string>

	

Provide 1 to 5 distinct TikTok usernames without the @ prefix. Exclude the username of the creator publishing the video.

	

Yes, when collab is present.

	

["creator_a","creator_b"]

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
For the requirements of each method, see Transfer Media Files.

	

Yes

	

FILE_UPLOAD

video_url

	

string

	

Required when source is PULL_FROM_URL. The URL TikTok downloads the video from. The URL's domain or URL prefix must be verified for your app.

	

Conditional

	

https://example.verified.domain.com/example_video.mp4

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

Request example: FILE_UPLOAD
curl --location 'https://open.tiktokapis.com/v2/post/publish/video/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data-raw '{
  "post_info": {
    "title": "this will be a funny #cat video on your @tiktok #fyp",
    "privacy_level": "MUTUAL_FOLLOW_FRIENDS",
    "disable_duet": false,
    "disable_comment": true,
    "disable_stitch": false,
    "video_cover_timestamp_ms": 1000
  },
  "source_info": {
    "source": "FILE_UPLOAD",
    "video_size": 50000123,
    "chunk_size": 10000000,
    "total_chunk_count": 5
  }
}'

Replace ACCESS_TOKEN with the user access token of the TikTok user who authorized your app.

Request example: PULL_FROM_URL
curl --location 'https://open.tiktokapis.com/v2/post/publish/video/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data-raw '{
  "post_info": {
    "title": "this will be a funny #cat video on your @tiktok #fyp",
    "privacy_level": "MUTUAL_FOLLOW_FRIENDS",
    "disable_duet": false,
    "disable_comment": true,
    "disable_stitch": false,
    "video_cover_timestamp_ms": 1000
  },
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

	

The identifiers for this post.

error

	

ErrorStruct

	

The error object. error.code is ok on success.

PublishInitData

Field

	

Type

	

Description

publish_id

	

string

	

The ID of this posting action. Pass it to Get Post Status to track the post. Maximum length: 64 characters.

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
    "publish_id": "v_pub_file~v2-1.123456789",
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

	

The access token doesn't carry the user's grant of the video.publish scope.

	

Ask the user to authorize the video.publish scope, then retry.

403

	

privacy_level_option_mismatch

	

privacy_level is missing or isn't one of the privacy_level_options returned by Query Creator Info. Repeated occurrences in a production app suggest a violation of TikTok's product-use guidance.

	

Display the creator's privacy level options, pass the one the user chooses, and retry.

403

	

reached_active_user_cap

	

Your app has reached its daily quota of active publishing users.

	

Retry the next day.

403

	

spam_risk_too_many_posts

	

The user has reached the daily cap for posts made through the API.

	

Ask the user to try again later.

403

	

spam_risk_user_banned_from_posting

	

The user is banned from making new posts.

	

Don't retry.

403

	

unaudited_client_can_only_post_to_private_accounts

	

Your app hasn't passed the Content Posting API audit, so it can post only to private accounts.

	

Request an audit for your app.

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
Post Content Directly to TikTok
Send a Video File to TikTok
Add Music to a Direct Post
Content Posting API Media Requirements
Content Posting API Error Handling
On this page
Endpoint
Rate limit
Request
Headers
Request body
PostInfo
MusicSoundInfo
CollabInfo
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