---
titulo: "Content Posting API — Photo Post (/v2/post/publish/content/init/)"
url: https://developers.tiktok.com/doc/content-posting-api-reference-photo-post
capturado_em: 2026-12-29
hash: f84104ad56e1b65b
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 16, 2026
Post or Upload Photos

Posts photos directly to the TikTok account of the user who authorized your app, or uploads them as a draft for the user to finish in TikTok. Set post_mode to choose. A direct post requires the video.publish scope, and you must query creator info first. An upload requires the video.upload scope.

Endpoint

HTTP URL

	

https://open.tiktokapis.com/v2/post/publish/content/init/

HTTP method

	

POST

Scopes

	

video.publish, video.upload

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

	

The user access token, prefixed with Bearer. The token must carry video.publish for a direct post or video.upload for an upload.

	

Yes

	

Bearer act.example12345Example12345Example

Content-Type

	

string

	

The media type of the request body.

	

Yes

	

application/json; charset=UTF-8

Body

Field

	

Type

	

Description

	

Required

	

Example

media_type

	

string

	

The type of media. Must be PHOTO.

	

Yes

	

PHOTO

post_mode

	

string

	

How the photos reach TikTok. One of:
• DIRECT_POST: Posts the photos directly to the user's account.
• MEDIA_UPLOAD: Uploads the photos as a draft. The user gets an inbox notification and finishes the post in TikTok's editing flow.

	

Yes

	

DIRECT_POST

post_info

	

PhotoPostInfo

	

The post's text, privacy level, and settings.

	

Yes

	

See PhotoPostInfo.

source_info

	

PhotoSourceInfo

	

Where TikTok gets the photos.

	

Yes

	

See PhotoSourceInfo.

is_aigc

	

Boolean

	

If true, the post is labeled with an AI-generated tag in its description. If false, it isn't.

	

No

	

false

PhotoPostInfo

Field

	

Type

	

Description

	

Required

	

Example

title

	

string

	

The post title. Maximum: 90 UTF-16 runes.

	

No

	

funny cat

description

	

string

	

The post description. Maximum: 4,000 UTF-16 runes.

	

No

	

this will be a #funny photomode on your @tiktok #fyp

privacy_level

	

string

	

Required when post_mode is DIRECT_POST. The privacy level of the post. Must be one of the privacy_level_options returned by Query Creator Info. One of:
• PUBLIC_TO_EVERYONE: Visible to everyone.
• MUTUAL_FOLLOW_FRIENDS: Visible to accounts that follow each other.
• FOLLOWER_OF_CREATOR: Visible to the creator's followers.
• SELF_ONLY: Visible only to the creator.

	

Conditional

	

PUBLIC_TO_EVERYONE

disable_comment

	

Boolean

	

Applies only when post_mode is DIRECT_POST. If true, other TikTok users can't comment on the post. If false, the creator's own setting applies.

	

No

	

true

auto_add_music

	

Boolean

	

Applies only when post_mode is DIRECT_POST. If true, TikTok adds recommended music to the photos, and the user can change it later in TikTok. If false, no music is added.

	

No

	

true

brand_content_toggle

	

Boolean

	

Required when post_mode is DIRECT_POST. If true, the post is labeled as a paid partnership that promotes a third-party business. If false, it isn't.

	

Conditional

	

false

brand_organic_toggle

	

Boolean

	

Required when post_mode is DIRECT_POST. If true, the post is labeled as promoting the creator's own business. If false, it isn't.

	

Conditional

	

false

PhotoSourceInfo

Field

	

Type

	

Description

	

Required

	

Example

source

	

string

	

How TikTok gets the photos. Must be PULL_FROM_URL.

	

Yes

	

PULL_FROM_URL

photo_images

	

list<string>

	

The URLs of the photos. Maximum: 35 URLs. Each URL must be publicly accessible, and its domain or URL prefix must be verified for your app.

	

Yes

	

["https://example.verified.domain.com/example-image-01.webp"]

photo_cover_index

	

int32

	

The index of the photo to use as the cover, starting from 0.

	

Yes

	

1

Example: DIRECT_POST
curl --location 'https://open.tiktokapis.com/v2/post/publish/content/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data-raw '{
  "post_info": {
    "title": "funny cat",
    "description": "this will be a #funny photomode on your @tiktok #fyp",
    "disable_comment": true,
    "privacy_level": "PUBLIC_TO_EVERYONE",
    "auto_add_music": true
  },
  "source_info": {
    "source": "PULL_FROM_URL",
    "photo_cover_index": 1,
    "photo_images": [
      "https://example.verified.domain.com/example-image-01.webp",
      "https://example.verified.domain.com/example-image-02.webp"
    ]
  },
  "post_mode": "DIRECT_POST",
  "media_type": "PHOTO"
}'

Replace ACCESS_TOKEN with a user access token that carries the video.publish scope.

Example: MEDIA_UPLOAD
curl --location 'https://open.tiktokapis.com/v2/post/publish/content/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data-raw '{
  "post_info": {
    "title": "funny cat",
    "description": "this will be a #funny photomode on your @tiktok #fyp"
  },
  "source_info": {
    "source": "PULL_FROM_URL",
    "photo_cover_index": 1,
    "photo_images": [
      "https://example.verified.domain.com/example-image-01.webp",
      "https://example.verified.domain.com/example-image-02.webp"
    ]
  },
  "post_mode": "MEDIA_UPLOAD",
  "media_type": "PHOTO"
}'

Replace ACCESS_TOKEN with a user access token that carries the video.upload scope.

Response
Body

Field

	

Type

	

Description

data

	

PublishInitData

	

The identifier for this post.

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

Example
{
  "data": {
    "publish_id": "p_pub_url~v2.123456789"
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

	

app_version_check_failed

	

post_mode is MEDIA_UPLOAD, but the user's TikTok app is older than version 31.8.

	

Ask the user to update the TikTok app, then retry.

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

	

The access token doesn't carry the user's grant of the video.publish or video.upload scope.

	

Ask the user to authorize the scope for the post_mode you're using, then retry.

403

	

privacy_level_option_mismatch

	

privacy_level is missing or isn't one of the privacy_level_options returned by Query Creator Info. Repeated occurrences in a production app suggest a violation of TikTok's product-use guidance.

	

Display the creator's privacy level options, pass the one the user chooses, and retry.

403

	

reached_active_user_cap

	

Your app has reached its daily quota of active publishing users.

	

Retry the next day.

403

	

spam_risk_too_many_pending_share

	

The user has reached the cap on pending uploads. A user can have at most 5 uploads in any 24-hour period that they haven't yet posted.

	

Ask the user to post or discard their pending drafts in TikTok, then retry.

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

	

The domain or URL prefix of a URL in photo_images isn't verified for your app.

	

Verify the URL's domain or prefix, then retry.

429

	

rate_limit_exceeded

	

The request exceeds the rate limit.

	

Wait until the limit resets, then retry.

5xx

	

internal_error

	

A TikTok server or network error occurred.

	

Retry later.

Related
Post Content Directly to TikTok
Upload Content as a Draft
Content Posting API Media Requirements
Content Posting API Error Handling
On this page
Endpoint
Rate limit
Request
Headers
Body
PhotoPostInfo
PhotoSourceInfo
Example: DIRECT_POST
Example: MEDIA_UPLOAD
Response
Body
PublishInitData
ErrorStruct
Example
Error codes
Related