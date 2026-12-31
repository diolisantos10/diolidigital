---
titulo: "Content Posting API — Media Transfer Guide (FILE_UPLOAD x PULL_FROM_URL, chunks, formatos e limites de mídia)"
url: https://developers.tiktok.com/doc/content-posting-api-media-transfer-guide
capturado_em: 2026-12-31
hash: b88059de310a8aef
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Last updated December 16, 2026
Transfer Media Files

When you initialize a post or upload with the Content Posting API, you choose how TikTok gets the media file. This guide explains the two transfer methods, shows how to send a video in chunks, and shows how to verify the URLs TikTok downloads from.

Prerequisites
You have a registered app with the Content Posting API product added.
Your media meets the media requirements.
You know which endpoint you're initializing with: Post a Video Directly, Upload a Video as a Draft, or Post or Upload Photos.
Choose a transfer method

Set source_info.source when you initialize the post. The following table compares the two methods:

Method

	

How it works

	

Media

	

Requirement

FILE_UPLOAD

	

TikTok returns an upload_url, and you send the file to it with PUT requests.

	

Videos

	

The upload must finish within 1 hour.

PULL_FROM_URL

	

TikTok downloads the file from a URL you provide. TikTok's download bandwidth can reach 100 Mbps.

	

Videos and photos

	

The URL's domain or URL prefix must be verified for your app.

Upload a file in chunks

With FILE_UPLOAD, you split the video into chunks and send them one at a time, in order, to the same upload_url. The video_size, chunk_size, and total_chunk_count you pass at initialization must follow the chunk restrictions. Each PUT request has the following shape:

PUT UPLOAD_URL HTTP/1.1
Content-Type: MIME_TYPE
Content-Length: BYTE_SIZE_OF_THIS_CHUNK
Content-Range: bytes FIRST_BYTE-LAST_BYTE/TOTAL_BYTE_LENGTH

BINARY_FILE_DATA

TikTok responds to each chunk with 206 until the last one, which returns 201. Each response includes a Content-Range header with the number of bytes received so far. For all status codes, see Send a Video File to TikTok.

Example: A video in 5 chunks

In this example, the video is 50,000,123 bytes and the chunk size is 10,000,000 bytes. Every request uses the same upload_url, a MIME_TYPE of video/mp4, and a TOTAL_BYTE_LENGTH of 50000123. The trailing 123 bytes are added to the fifth chunk, because a separate 123-byte chunk would be smaller than the 5 MB minimum.

Initialize the post with the following source_info:

"source_info": {
  "source": "FILE_UPLOAD",
  "video_size": 50000123,
  "chunk_size": 10000000,
  "total_chunk_count": 5
}

Then send the following requests:

Request

	

FIRST_BYTE

	

LAST_BYTE

	

BYTE_SIZE_OF_THIS_CHUNK

	

Response

1

	

0

	

9999999

	

10000000

	

206

2

	

10000000

	

19999999

	

10000000

	

206

3

	

20000000

	

29999999

	

10000000

	

206

4

	

30000000

	

39999999

	

10000000

	

206

5

	

40000000

	

50000122

	

10000123

	

201

Example: A video in 1 request

In this example, the video is 4,194,304 bytes (4 MB). A video smaller than 5 MB must be sent whole, so chunk_size equals video_size and total_chunk_count is 1.

Initialize the post with the following source_info:

"source_info": {
  "source": "FILE_UPLOAD",
  "video_size": 4194304,
  "chunk_size": 4194304,
  "total_chunk_count": 1
}

Then send one request with a FIRST_BYTE of 0, a LAST_BYTE of 4194303, and a BYTE_SIZE_OF_THIS_CHUNK of 4194304. TikTok responds with 201.

Pull media from a URL

With PULL_FROM_URL, TikTok starts downloading as soon as you initialize the post. You must verify URL ownership on your app page. Additionally, the media URL must meet the following requirements:

It's on a domain or URL prefix that you've verified.
It uses HTTPS.
It doesn't redirect. TikTok doesn't follow redirects, and URLs that return an HTTP 3xx status are invalid.
It stays accessible for the whole download. The download times out 1 hour after it starts.

To test PULL_FROM_URL without verifying a domain, you can use this sample video.

To track the download, see Track Post Status.

Verify ownership of your media URL

Before TikTok can download from a URL, you must prove that you own its domain or URL prefix:

Sign in to the TikTok for Developers website and go to your app page.
In the URL properties section, add your domain or URL prefix. You must have manage or write access to the property.
The URL properties section on the app page.
Verify the property. For a domain, add the signature string TikTok gives you to the domain's DNS records.
The verification dialog for a domain property.
Domain rules

A domain can be a base domain, such as example.com, or a subdomain, such as subdomain.example.com. After you verify a domain, all paths under it and under its subdomains are verified for your app.

For example, if you verify static.example.com, then https://video.static.example.com/tiktok/example.mp4 is verified, but https://example.com/videos/example.mp4 isn't.

URL prefix rules

A URL prefix has the form https:// + host + path + /. The host must be a domain, not an IP address. After you verify a URL prefix, all URLs that start with that exact prefix are verified for your app.

For example, if you verify https://example.com/videos/user/, then https://example.com/videos/user/123/example.mp4 is verified, but https://example.com/videos/2023/user/123/example.mp4 isn't.

Optional: Cancel a download

You can cancel a slow PULL_FROM_URL download for a direct post or an upload, on a best-effort basis. You can't cancel a download that is nearly complete or already being processed. To cancel one, call Cancel a Pull from URL Task with the publish_id.

Related
Send a Video File to TikTok
Content Posting API Media Requirements
Track Post Status
On this page
Prerequisites
Choose a transfer method
Upload a file in chunks
Example: A video in 5 chunks
Example: A video in 1 request
Pull media from a URL
Verify ownership of your media URL
Domain rules
URL prefix rules
Optional: Cancel a download
Related