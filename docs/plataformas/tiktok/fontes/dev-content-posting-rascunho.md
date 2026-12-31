---
titulo: "Content Posting API — Upload Content (enviar para a caixa de entrada/rascunho, sem publicar)"
url: https://developers.tiktok.com/doc/content-posting-api-get-started-upload-content
capturado_em: 2026-12-31
hash: 85a4169efd5335ab
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 16, 2026
Upload Content as a Draft

This guide shows you how to upload videos and photos to a user's TikTok account as a draft. TikTok sends the user an inbox notification, and the user edits and posts the content in TikTok's editing flow. To post content without the user opening TikTok, see Post Content Directly to TikTok.

Prerequisites
You have a registered app on the Developer Portal, with the Content Posting API product added.
The Content Posting API product added to an app on the app page.
Your app is approved for the video.upload scope, and the target TikTok user has authorized your app for it. Learn more about scopes.
You have the access token and open ID of the TikTok user. Learn how to get a user access token.
For videos, you have a video file that meets the video requirements, such as an MP4 with H.264 encoding. The file can be on your server, or at a URL on a domain or URL prefix you've verified.
For photos, you have photo URLs on a verified domain or URL prefix. The photos must meet the photo requirements.
Tell users how to finish the post

An uploaded draft isn't posted until the user finishes it in TikTok. In your app, tell users that they must open the inbox notification in TikTok to continue editing and post the content.

A user can have at most 5 uploaded drafts that they haven't posted in any 24-hour period. After that, uploads fail with spam_risk_too_many_pending_share.

Upload a video

To upload a video, initialize the upload, send the file if needed, and check the status:

Initialize the upload with Upload a Video as a Draft. Choose a transfer method:
If the video file is on your server, set source to FILE_UPLOAD.
If the video is hosted at a URL, set source to PULL_FROM_URL.

Request with FILE_UPLOAD:

curl --location 'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data '{
  "source_info": {
    "source": "FILE_UPLOAD",
    "video_size": VIDEO_SIZE,
    "chunk_size": VIDEO_SIZE,
    "total_chunk_count": 1
  }
}'

Replace VIDEO_SIZE with the size of your video file in bytes. This example sends the file in one chunk, which works for files of 64 MB or smaller.Response:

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

Request with PULL_FROM_URL:

curl --location 'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data '{
  "source_info": {
    "source": "PULL_FROM_URL",
    "video_url": "https://example.verified.domain.com/example_video.mp4"
  }
}'

Response:

{
  "data": {
    "publish_id": "v_inbox_url~v2.123456789"
  },
  "error": {
    "code": "ok",
    "message": "",
    "log_id": "202508010000000000000000000000000"
  }
}

Save the publish_id from the response.

If you used FILE_UPLOAD, send the video file to the upload_url from the response with a PUT request. The upload_url is valid for 1 hour. For chunking rules, see Transfer Media Files.
curl --location --request PUT 'UPLOAD_URL' \
--header 'Content-Range: bytes 0-30567099/30567100' \
--header 'Content-Length: 30567100' \
--header 'Content-Type: video/mp4' \
--data-binary '@/path/to/file/example.mp4'

Replace UPLOAD_URL with the full upload_url, including its query parameters. For the headers and status codes, see Send a Video File to TikTok.

Check the status of the upload with the publish_id. See Check the upload status.
Upload photos

To upload photos, call Post or Upload Photos with post_mode set to MEDIA_UPLOAD and media_type set to PHOTO. The photo endpoint differs from the video endpoint in the following ways:

Photos can be sent only with PULL_FROM_URL. List up to 35 photo URLs in photo_images, and set the cover with photo_cover_index.
You can send a title and description. They appear in TikTok's editing flow when the user opens the notification.
The user's TikTok app must be version 31.8 or later. Otherwise, the request fails with app_version_check_failed.

Request:

curl --location 'https://open.tiktokapis.com/v2/post/publish/content/init/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data-raw '{
  "post_info": {
    "title": "funny cat",
    "description": "this will be a #funny photo on your @tiktok #fyp"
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
Check the upload status

TikTok processes the content asynchronously. With the publish_id from the initialize step, check the status:

curl --location 'https://open.tiktokapis.com/v2/post/publish/status/fetch/' \
--header 'Authorization: Bearer ACCESS_TOKEN' \
--header 'Content-Type: application/json; charset=UTF-8' \
--data '{
  "publish_id": "v_inbox_file~v2.123456789"
}'

When data.status is SEND_TO_USER_INBOX, TikTok has sent the user the notification. It changes to PUBLISH_COMPLETE after the user posts the content. To get status changes by webhook instead, see Track Post Status.

Related
Track Post Status
Transfer Media Files
Upload a Video as a Draft
On this page
Prerequisites
Tell users how to finish the post
Upload a video
Upload photos
Check the upload status
Related