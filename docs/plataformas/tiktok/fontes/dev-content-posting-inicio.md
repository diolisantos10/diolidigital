---
titulo: "Content Posting API — Get Started (TikTok for Developers)"
url: https://developers.tiktok.com/doc/content-posting-api-get-started
capturado_em: 2026-12-29
hash: 3ffa502273859cef
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 16, 2026
Post Content Directly to TikTok

This guide shows you how to post videos and photos directly to a user's TikTok profile with Direct Post from the Content Posting API. The user chooses the caption, privacy level, and interaction settings in your app, and the content is posted without the user opening TikTok. To let the user finish the post in TikTok instead, see Upload Content as a Draft.

Until your app passes the Content Posting API audit, every direct post is restricted to private viewing. Test your integration by posting to your own TikTok account.

Prerequisites
You have a registered app on the Developer Portal.
The target TikTok user has authorized your app for the video.publish scope, and you have their access token and open ID. To test, use your own TikTok account. Learn how to get a user access token.
For videos, you have a video file that meets the video requirements, such as an MP4 with H.264 encoding. The file can be on your server, or at a URL on a domain or URL prefix you've verified.
For photos, you have photo URLs on a verified domain or URL prefix. The photos must meet the photo requirements.
Add the Content Posting API to your app

To post directly, your app needs the Content Posting API product with Direct Post turned on:

On your app page on the Developer Portal, click Add products, then add Content Posting API.
In the Content Posting API settings, turn on Direct Post.
Request the video.publish scope for your app. Learn more about scopes.
Query creator info

Before every direct post, call Query Creator Info to get the target creator's latest information. Your app must use it to render its export page: show the account the content is posted to, the privacy levels the creator can choose from, and the interaction settings. For the full requirements, see the Content Sharing Guidelines.

Request:

curl --location --request POST 'https://open.tiktokapis.com/v2/post/publish/creator_info/query/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8'

Replace ACCESS_TOKEN with the user access token of the TikTok user.

Response:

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

After the user enters the post's details and explicitly consents to send the content to TikTok, initialize the post. Pass the privacy_level the user chose. It must be one of the returned privacy_level_options. For all response fields, see Query Creator Info.

Post a video

To post a video, initialize the post, send the file if needed, and check the status:

Initialize the post with Post a Video Directly. Choose a transfer method:
If the video file is on your server, set source to FILE_UPLOAD.
If the video is hosted at a URL, set source to PULL_FROM_URL.
Request with FILE_UPLOAD:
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
Response:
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
Request with PULL_FROM_URL:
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
Response:
{
  "data": {
    "publish_id": "v_pub_url~v2.123456789"
  },
  "error": {
    "code": "ok",
    "message": "",
    "log_id": "202508010000000000000000000000000"
  }
}
If the video is 64 MB or smaller, you can send it in one chunk: set chunk_size to the same value as video_size, and total_chunk_count to 1.
Save the publish_id from the response.
If you used FILE_UPLOAD, send the video file to the upload_url from the response with a PUT request. The upload_url is valid for 1 hour. TikTok processes the video after it receives the last chunk. For chunking rules, see Transfer Media Files.
curl --location --request PUT 'UPLOAD_URL' \
--header 'Content-Range: bytes 0-30567099/30567100' \
--header 'Content-Length: 30567100' \
--header 'Content-Type: video/mp4' \
--data-binary '@/path/to/file/example.mp4'
Replace UPLOAD_URL with the full upload_url, including its query parameters. For the headers and status codes, see Send a Video File to TikTok.
Check the status of the post with the publish_id. See Check the post status.
Post photos

To post photos, call Post or Upload Photos with post_mode set to DIRECT_POST and media_type set to PHOTO. The photo endpoint differs from the video endpoint in the following ways:

Photos can be sent only with PULL_FROM_URL. List up to 35 photo URLs in photo_images, and set the cover with photo_cover_index.
post_info takes a title and a description instead of a single caption.
You can set auto_add_music to true to add recommended music. The user can change it later in TikTok.

Request:

curl --location 'https://open.tiktokapis.com/v2/post/publish/content/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data-raw '{
  "post_info": {
    "title": "funny cat",
    "description": "this will be a #funny photo on your @tiktok #fyp",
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

Response:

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
Optional: Add music to a video

You can add a trending track from TikTok's Commercial Music Library to a direct video post. Get the track's clip ID with Get Popular Tracks, then pass it in post_info.music_sound_info. For the steps, see Add Music to a Direct Post.

Check the post status

TikTok processes the content asynchronously. With the publish_id from the initialize step, check the status:

curl --location 'https://open.tiktokapis.com/v2/post/publish/status/fetch/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data '{
  "publish_id": "v_pub_url~v2.123456789"
}'

When data.status is PUBLISH_COMPLETE, the content is posted. To confirm, open TikTok with the account you posted to and go to its profile. Until your app passes the audit, the post is visible only to that account. To get status changes by webhook instead of polling, see Track Post Status.

Lift the private-viewing restriction

All content that unaudited apps post is restricted to private viewing. After you've tested your integration, request an audit so that TikTok can verify that your app complies with the TikTok for Developers Terms of Service. After your app passes, posts use the privacy level the user chose.

Related
Track Post Status
Transfer Media Files
Post a Video Directly
Content Sharing Guidelines
On this page
Prerequisites
Add the Content Posting API to your app
Query creator info
Post a video
Post photos
Optional: Add music to a video
Check the post status
Lift the private-viewing restriction
Related