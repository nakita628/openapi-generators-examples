import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  AccountSchema,
  AuthenticatePayloadSchema,
  CaptionsListResponseSchema,
  ChapterSchema,
  ChaptersListResponseSchema,
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
  MetadataSchema,
  PlayerCreationPayloadSchema,
  PlayerSchema,
  PlayersListResponseSchema,
  RawStatisticsListLiveStreamAnalyticsResponseSchema,
  RawStatisticsListPlayerSessionEventsResponseSchema,
  RawStatisticsListSessionsResponseSchema,
  RefreshTokenPayloadSchema,
  SubtitleSchema,
  TokenCreatePayloadSchema,
  TokenListResponseSchema,
  UploadTokenSchema,
  VideoCreatePayloadSchema,
  VideoSchema,
  VideosListResponseSchema,
  VideostatusSchema,
  WebhookSchema,
  WebhooksCreatePayloadSchema,
  WebhooksListResponseSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Account'],
      summary: 'Show account',
      description:
        'Deprecated. Authenticate and get a token, then you can use the bearer token here to retrieve details about your account.',
      deprecated: true,
      successDescription: 'Success',
    })
    .output(AccountSchema),
  getAnalyticsLiveStreamsLiveStreamId: oc
    .route({
      method: 'GET',
      path: '/analytics/live-streams/{liveStreamId}',
      tags: ['Analytics'],
      summary: 'List live stream player sessions',
      successDescription: 'Success',
    })
    .input(
      v.object({
        liveStreamId: v.string(),
        period: v.optional(v.string()),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(RawStatisticsListLiveStreamAnalyticsResponseSchema),
  getAnalyticsSessionsSessionIdEvents: oc
    .route({
      method: 'GET',
      path: '/analytics/sessions/{sessionId}/events',
      tags: ['Analytics'],
      summary: 'List player session events',
      description: "Useful to track and measure video's engagement.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        sessionId: v.string(),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(RawStatisticsListPlayerSessionEventsResponseSchema),
  getAnalyticsVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/analytics/videos/{videoId}',
      tags: ['Analytics'],
      summary: 'List video player sessions',
      description:
        'Retrieve all available user sessions for a specific video. Tutorials that use the [analytics endpoint](https://api.video/blog/endpoints/analytics).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        videoId: v.string(),
        period: v.optional(v.string()),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(RawStatisticsListSessionsResponseSchema),
  postAuthApiKey: oc
    .route({
      method: 'POST',
      path: '/auth/api-key',
      tags: ['Authentication'],
      summary: 'Authenticate',
      description:
        'To get started, submit your API key in the body of your request. api.video returns an access token that is valid for one hour (3600 seconds). A refresh token is also returned. View a [tutorial](https://api.video/blog/tutorials/authentication-tutorial) on authentication.\nAll tutorials using the [authentication endpoint](https://api.video/blog/endpoints/authenticate)',
      successDescription: 'Success',
    })
    .input(AuthenticatePayloadSchema)
    .output(AccessTokenSchema),
  postAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/auth/refresh',
      tags: ['Authentication'],
      summary: 'Refresh token',
      description:
        'Use the refresh endpoint with the refresh token you received when you first authenticated using the api-key endpoint. Send the refresh token in the body of your request. The api.video API returns a new access token that is valid for one hour (3600 seconds) and a new refresh token. \n',
      successDescription: 'Success',
    })
    .input(RefreshTokenPayloadSchema)
    .output(AccessTokenSchema),
  getLiveStreams: oc
    .route({
      method: 'GET',
      path: '/live-streams',
      tags: ['Live'],
      summary: 'List all live streams',
      description:
        'With no parameters added to the url, this will return all livestreams. Query by name or key to limit the list.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        streamKey: v.optional(v.string()),
        name: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(LiveStreamListResponseSchema),
  postLiveStreams: oc
    .route({
      method: 'POST',
      path: '/live-streams',
      tags: ['Live'],
      summary: 'Create live stream',
      description:
        "A live stream will give you the 'connection point' to RTMP your video stream to api.video. It will also give you the details for viewers to watch the same livestream.  The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer. See our [Live Stream Tutorial](https://api.video/blog/tutorials/live-stream-tutorial) for a walkthrough of this API with OBS. Your RTMP endpoint for the livestream is rtmp://broadcast.api.video/s/{streamKey}\nTutorials that [create live streams](https://api.video/blog/endpoints/live-create).",
      successDescription: 'Success',
    })
    .input(LiveStreamCreatePayloadSchema)
    .output(LiveStreamSchema),
  getLiveStreamsLiveStreamId: oc
    .route({
      method: 'GET',
      path: '/live-streams/{liveStreamId}',
      tags: ['Live'],
      summary: 'Show live stream',
      description:
        "Supply a LivestreamId, and you'll get all the details for streaming into, and watching the livestream. Tutorials that use the [show livestream endpoint](https://api.video/blog/endpoints/live-stream-status).",
      successDescription: 'Success',
    })
    .input(v.object({ liveStreamId: v.string() }))
    .output(LiveStreamSchema),
  deleteLiveStreamsLiveStreamId: oc
    .route({
      method: 'DELETE',
      path: '/live-streams/{liveStreamId}',
      tags: ['Live'],
      summary: 'Delete a live stream',
      successStatus: 204,
    })
    .input(v.object({ liveStreamId: v.string() })),
  patchLiveStreamsLiveStreamId: oc
    .route({
      method: 'PATCH',
      path: '/live-streams/{liveStreamId}',
      tags: ['Live'],
      summary: 'Update a live stream',
      description:
        "Use this endpoint to update the player, or to turn recording on/off (saving a copy of the livestream). NOTE: If the livestream is actively streaming, changing the recording status will only affect the NEXT stream.    The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        liveStreamId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name you want to use for your live stream.'),
            v.metadata({ examples: ['My Live Stream Video'] }),
          ),
        ),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID for the player associated with a live stream that you want to update.',
            ),
            v.metadata({ examples: ['pl45KFKdlddgk654dspkze'] }),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
            ),
          ),
        ),
        record: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Use this to indicate whether you want the recording on or off. On is true, off is false.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(LiveStreamSchema),
  postLiveStreamsLiveStreamIdThumbnail: oc
    .route({
      method: 'POST',
      path: '/live-streams/{liveStreamId}/thumbnail',
      tags: ['Live'],
      summary: 'Upload a thumbnail',
      description:
        'Upload an image to use as a backdrop for your livestream. Tutorials that [update live stream thumbnails](https://api.video/blog/endpoints/live-upload-a-thumbnail).',
      successStatus: 201,
    })
    .input(v.object({ liveStreamId: v.string() }))
    .output(LiveStreamSchema),
  deleteLiveStreamsLiveStreamIdThumbnail: oc
    .route({
      method: 'DELETE',
      path: '/live-streams/{liveStreamId}/thumbnail',
      tags: ['Live'],
      summary: 'Delete a thumbnail',
      description: 'Send the unique identifier for a live stream to delete it from the system.',
      successDescription: 'Success',
    })
    .input(v.object({ liveStreamId: v.string() }))
    .output(LiveStreamSchema),
  getPlayers: oc
    .route({
      method: 'GET',
      path: '/players',
      tags: ['Players'],
      summary: 'List all players',
      description:
        'Retrieve a list of all the players you created, as well as details about each one.\nTutorials that use the [player endpoint](https://api.video/blog/endpoints/player).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        sortBy: v.optional(v.picklist(['createdAt', 'updatedAt'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(PlayersListResponseSchema),
  postPlayers: oc
    .route({
      method: 'POST',
      path: '/players',
      tags: ['Players'],
      summary: 'Create a player',
      description: 'Create a player for your video, and customise it.',
      successStatus: 201,
    })
    .input(PlayerCreationPayloadSchema)
    .output(PlayerSchema),
  getPlayersPlayerId: oc
    .route({
      method: 'GET',
      path: '/players/{playerId}',
      tags: ['Players'],
      summary: 'Show a player',
      description:
        'Use a player ID to retrieve details about the player and display it for viewers.',
      successDescription: 'Success',
    })
    .input(v.object({ playerId: v.string() }))
    .output(PlayerSchema),
  deletePlayersPlayerId: oc
    .route({
      method: 'DELETE',
      path: '/players/{playerId}',
      tags: ['Players'],
      summary: 'Delete a player',
      description:
        'Delete a player if you no longer need it. You can delete any player that you have the player ID for.',
      successStatus: 204,
    })
    .input(v.object({ playerId: v.string() })),
  patchPlayersPlayerId: oc
    .route({
      method: 'PATCH',
      path: '/players/{playerId}',
      tags: ['Players'],
      summary: 'Update a player',
      description:
        'Use a player ID to update specific details for a player. NOTE: It may take up to 10 min before the new player configuration is available from our CDN.',
      successDescription: 'Success',
    })
    .input(v.object({ playerId: v.string() }))
    .output(PlayerSchema),
  postPlayersPlayerIdLogo: oc
    .route({
      method: 'POST',
      path: '/players/{playerId}/logo',
      tags: ['Players'],
      summary: 'Upload a logo',
      description:
        'The uploaded image maximum size should be 200x100 and its weight should be 200KB.  It will be scaled down to 30px height and converted to PNG to be displayed in the player.',
      successStatus: 201,
    })
    .input(v.object({ playerId: v.string() }))
    .output(PlayerSchema),
  deletePlayersPlayerIdLogo: oc
    .route({
      method: 'DELETE',
      path: '/players/{playerId}/logo',
      tags: ['Players'],
      summary: 'Delete logo',
      successStatus: 204,
    })
    .input(v.object({ playerId: v.string() }))
    .output(v.object({})),
  postUpload: oc
    .route({
      method: 'POST',
      path: '/upload',
      tags: ['Videos - Delegated upload'],
      summary: 'Upload with an upload token',
      description:
        'When given a token, anyone can upload a file to the URI `https://ws.api.video/upload?token=<tokenId>`.\n\nExample with cURL:\n\n```curl\n$ curl  --request POST --url \'https://ws.api.video/upload?token=toXXX\'\n --header \'content-type: multipart/form-data\'\n -F file=@video.mp4\n```\n\nOr in an HTML form, with a little JavaScript to convert the form into JSON:\n```html\n<!--form for user interaction-->\n<form name="videoUploadForm" >\n  <label for=video>Video:</label>\n  <input type=file name=source/><br/>\n  <input value="Submit" type="submit">\n</form>\n<div></div>\n<!--JS takes the form data \n    uses FormData to turn the response into JSON.\n    then uses POST to upload the video file.\n    Update the token parameter in the url to your upload token.\n    -->\n<script>\n   var form = document.forms.namedItem("videoUploadForm");\t\n   form.addEventListener(\'submit\', function(ev) {\n\t ev.preventDefault();\n     var oOutput = document.querySelector("div"),\n         oData = new FormData(form);\n     var oReq = new XMLHttpRequest();\n\t \n     oReq.open("POST", "https://ws.api.video/upload?token=toXXX", true);\n     oReq.send(oData);\n\t oReq.onload = function(oEvent) {\n       if (oReq.status ==201) {\n         oOutput.innerHTML = "Your video is uploaded!<br/>"  + oReq.response;\n       } else {\n         oOutput.innerHTML = "Error " + oReq.status + " occurred when trying to upload your file.<br \\/>";\n       }\n     };\n   }, false);\t\n</script>\n```\n\n\n### Dealing with large files\n\nWe have created a <a href=\'https://api.video/blog/tutorials/uploading-large-files-with-javascript\'>tutorial</a> to walk through the steps required.',
      successStatus: 201,
    })
    .input(v.object({ token: v.string() }))
    .output(VideoSchema),
  getUploadTokens: oc
    .route({
      method: 'GET',
      path: '/upload-tokens',
      tags: ['Videos - Delegated upload'],
      summary: 'List all active upload tokens.',
      description:
        'A delegated token is used to allow secure uploads without exposing your API key. Use this endpoint to retrieve a list of all currently active delegated tokens.\nTutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        sortBy: v.optional(v.picklist(['createdAt', 'ttl'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(TokenListResponseSchema),
  postUploadTokens: oc
    .route({
      method: 'POST',
      path: '/upload-tokens',
      tags: ['Videos - Delegated upload'],
      summary: 'Generate an upload token',
      description:
        'Use this endpoint to generate an upload token. You can use this token to authenticate video uploads while keeping your API key safe. Tutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
      successDescription: 'Success',
    })
    .input(TokenCreatePayloadSchema)
    .output(UploadTokenSchema),
  getUploadTokensUploadToken: oc
    .route({
      method: 'GET',
      path: '/upload-tokens/{uploadToken}',
      tags: ['Videos - Delegated upload'],
      summary: 'Show upload token',
      description:
        'You can retrieve details about a specific upload token if you have the unique identifier for the upload token. Add it in the path of the endpoint. Details include time-to-live (ttl), when the token was created, and when it will expire.',
      successDescription: 'Success',
    })
    .input(v.object({ uploadToken: v.string() }))
    .output(UploadTokenSchema),
  deleteUploadTokensUploadToken: oc
    .route({
      method: 'DELETE',
      path: '/upload-tokens/{uploadToken}',
      tags: ['Videos - Delegated upload'],
      summary: 'Delete an upload token',
      description:
        'Delete an existing upload token. This is especially useful for tokens you may have created that do not expire.',
      successStatus: 204,
    })
    .input(v.object({ uploadToken: v.string() })),
  getVideos: oc
    .route({
      method: 'GET',
      path: '/videos',
      tags: ['Videos'],
      summary: 'List all videos',
      description:
        'Requests to this endpoint return a list of your videos (with all their details). With no parameters added to this query, the API returns all videos. You can filter what videos the API returns using the parameters described below.  We have [several tutorials](https://api.video/blog/endpoints/video-list) that demonstrate this endpoint.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        title: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        description: v.optional(v.string()),
        liveStreamId: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(v.string()),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(VideosListResponseSchema),
  postVideos: oc
    .route({
      method: 'POST',
      path: '/videos',
      tags: ['Videos'],
      summary: 'Create a video',
      description:
        'To create a video, you create its container&parameters first, before adding the video file (exception - when using an existing HTTP source).\n* Videos are public by default. [Learn about Private videos](https://api.video/blog/tutorials/tutorial-private-videos)\n* Up to 6 responsive video streams will be created (from 240p to 4k)\n* Mp4 encoded versions are created at the highest quality (max 1080p) by default.\n* Panoramic videos are for videos recorded in 360 degrees.  You can toggle this after your 360 video upload.\n* Searchable parameters: title, description, tags and metadata\n\n ```shell\n$ curl https://ws.api.video/videos \\ -H \'Authorization: Bearer {access_token} \\ -d \'{"title":"My video", \n     "description":"so many details",\n     "mp4Support":true\n}\'\n```  \n\n## add an URL to upload on creation\nYou can also create a video directly from a video hosted on a third-party server by giving its URI in `source` parameter:\n```shell\n$ curl https://ws.api.video/videos \\\n-H \'Authorization: Bearer {access_token} \\\n-d \'{"source":"http://uri/to/video.mp4", "title":"My video"}\'\n```\n\nIn this case, the service will respond `202 Accepted` and ingest the video asynchronously.\n## Track users with Dynamic Metadata\nMetadata values can be a key:value where the values are predefined, but Dynamic metadata allows you to enter *any* value for a defined key.  To defined a dynamic metadata pair use:\n``` "metadata":[{"dynamicKey": "__dynamicKey__"}] ```\n\nThe double underscore on both sides of the value allows any variable to be added for a given video session. Added the the url you might have:\n``` <iframe type="text/html" src="https://embed.api.video/vod/vi6QvU9dhYCzW3BpPvPsZUa8?metadata[classUserName]=Doug" width="960" height="320" frameborder="0" scrollling="no"></iframe> ```\n\n\nThis video session will be tagged as watched by Doug - allowing for in-depth analysis on how each viewer interacts with the videos.\n### We have tutorials on:\n* [Creating and uploading videos](https://api.video/blog/tutorials/video-upload-tutorial)\n* [Uploading large videos](https://api.video/blog/tutorials/video-upload-tutorial-large-videos)\n\n\n* [Using tags with videos](https://api.video/blog/tutorials/video-tagging-best-practices)\n* [Private videos](https://api.video/blog/tutorials/tutorial-private-videos)\n* [Using Dynamic Metadata](https://api.video/blog/tutorials/dynamic-metadata)\n\n* Full list of [tutorials](https://api.video/blog/endpoints/video-create) that demonstrate this endpoint.\n',
      successStatus: 201,
    })
    .input(VideoCreatePayloadSchema)
    .output(VideoSchema),
  getVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/videos/{videoId}',
      tags: ['Videos'],
      summary: 'Show a video',
      description:
        'This call provides the same JSON information provided on video creation. For private videos, it will generate a unique token url. Use this to retrieve any details you need about a video, or set up a private viewing URL. Tutorials using [video GET](https://api.video/blog/endpoints/video-get).',
      successDescription: 'Success',
    })
    .input(v.object({ videoId: v.string() }))
    .output(VideoSchema),
  deleteVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{videoId}',
      tags: ['Videos'],
      summary: 'Delete a video',
      description:
        'If you do not need a video any longer, you can send a request to delete it. All you need is the videoId. Tutorials using [video deletion](https://api.video/blog/endpoints/video-delete).',
      successStatus: 204,
    })
    .input(v.object({ videoId: v.string() })),
  patchVideosVideoId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{videoId}',
      tags: ['Videos'],
      summary: 'Update a video',
      description:
        'Use this endpoint to update the parameters associated with your video. The video you are updating is determined by the video ID you provide in the path. For each parameter you want to update, include the update in the request body. NOTE: If you are updating an array, you must provide the entire array as what you provide here overwrites what is in the system rather than appending to it. Tutorials using [video update](https://api.video/blog/endpoints/video-update).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        videoId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A brief description of the video.'),
            v.metadata({ examples: ['A film about good books.'] }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.array(MetadataSchema),
            v.description(
              'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
            ),
          ),
        ),
        mp4Support: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the player supports the mp4 format.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        panoramic: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the video is a 360 degree or immersive video.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique ID for the player you want to associate with your video.'),
            v.metadata({ examples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'] }),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
            ),
            v.metadata({ examples: ['["maths", "string theory", "video"]'] }),
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('The title you want to use for your video.')),
        ),
      }),
    )
    .output(VideoSchema),
  getVideosVideoIdCaptions: oc
    .route({
      method: 'GET',
      path: '/videos/{videoId}/captions',
      tags: ['Captions'],
      summary: 'List video captions',
      description: 'Retrieve a list of available captions for the videoId you provide.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        videoId: v.string(),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(CaptionsListResponseSchema),
  getVideosVideoIdCaptionsLanguage: oc
    .route({
      method: 'GET',
      path: '/videos/{videoId}/captions/{language}',
      tags: ['Captions'],
      summary: 'Show a caption',
      description:
        'Display a caption for a video in a specific language. If the language is available, the caption is returned. Otherwise, you will get a response indicating the caption was not found.\nTutorials that use the [captions endpoint](https://api.video/blog/endpoints/captions).',
      successDescription: 'Success',
    })
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(SubtitleSchema),
  postVideosVideoIdCaptionsLanguage: oc
    .route({
      method: 'POST',
      path: '/videos/{videoId}/captions/{language}',
      tags: ['Captions'],
      summary: 'Upload a caption',
      description:
        'Upload a VTT file to add captions to your video.\n Read our [captioning tutorial](https://api.video/blog/tutorials/adding-captions) for more details.',
      successDescription: 'Success',
    })
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(SubtitleSchema),
  deleteVideosVideoIdCaptionsLanguage: oc
    .route({
      method: 'DELETE',
      path: '/videos/{videoId}/captions/{language}',
      tags: ['Captions'],
      summary: 'Delete a caption',
      description:
        'Delete a caption in a specific language by providing the video ID for the video you want to delete the caption from and the language the caption is in.',
      successStatus: 204,
    })
    .input(v.object({ videoId: v.string(), language: v.string() })),
  patchVideosVideoIdCaptionsLanguage: oc
    .route({
      method: 'PATCH',
      path: '/videos/{videoId}/captions/{language}',
      tags: ['Captions'],
      summary: 'Update caption',
      description: 'To have the captions on automatically, use this PATCH to set default: true.',
      successDescription: 'Success',
    })
    .input(
      v.object({ videoId: v.string(), language: v.string(), default: v.optional(v.boolean()) }),
    )
    .output(SubtitleSchema),
  getVideosVideoIdChapters: oc
    .route({
      method: 'GET',
      path: '/videos/{videoId}/chapters',
      tags: ['Chapters'],
      summary: 'List video chapters',
      description: 'Retrieve a list of all chapters for a specified video.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        videoId: v.string(),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(ChaptersListResponseSchema),
  getVideosVideoIdChaptersLanguage: oc
    .route({
      method: 'GET',
      path: '/videos/{videoId}/chapters/{language}',
      tags: ['Chapters'],
      summary: 'Show a chapter',
      description:
        'Chapters help your viewers find the sections of the video they are most interested in viewing. Tutorials that use the [chapters endpoint](https://api.video/blog/endpoints/chapters).',
      successDescription: 'Success',
    })
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(ChapterSchema),
  postVideosVideoIdChaptersLanguage: oc
    .route({
      method: 'POST',
      path: '/videos/{videoId}/chapters/{language}',
      tags: ['Chapters'],
      summary: 'Upload a chapter',
      description:
        'Chapters help break the video into sections. Read our [tutorial](https://api.video/blog/tutorials/adding-chapters-to-your-videos) for more details.',
      successDescription: 'Success',
    })
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(ChapterSchema),
  deleteVideosVideoIdChaptersLanguage: oc
    .route({
      method: 'DELETE',
      path: '/videos/{videoId}/chapters/{language}',
      tags: ['Chapters'],
      summary: 'Delete a chapter',
      successStatus: 204,
    })
    .input(v.object({ videoId: v.string(), language: v.string() })),
  postVideosVideoIdSource: oc
    .route({
      method: 'POST',
      path: '/videos/{videoId}/source',
      tags: ['Videos'],
      summary: 'Upload a video',
      description:
        "To upload a video to the videoId you created. Replace {videoId} with the id you'd like to use, {access_token} with your token, and /path/to/video.mp4 with the path to the video you'd like to upload. You can only upload your video to the videoId once.\n```bash\ncurl https://ws.api.video/videos/{videoId}/source \\\n  -H 'Authorization: Bearer {access_token}' \\\n  -F file=@/path/to/video.mp4\n\n  ```\nTutorials using [video upload](https://api.video/blog/endpoints/video-upload).",
      successStatus: 201,
    })
    .input(v.object({ videoId: v.string() }))
    .output(VideoSchema),
  getVideosVideoIdStatus: oc
    .route({
      method: 'GET',
      path: '/videos/{videoId}/status',
      tags: ['Videos'],
      summary: 'Show video status',
      description:
        'This API provides upload status & encoding status to determine when the video is uploaded or ready to playback. Once encoding is completed, the response also lists the available stream qualities. Tutorials using [video status](https://api.video/blog/endpoints/video-status).',
      successDescription: 'Success',
    })
    .input(v.object({ videoId: v.string() }))
    .output(VideostatusSchema),
  postVideosVideoIdThumbnail: oc
    .route({
      method: 'POST',
      path: '/videos/{videoId}/thumbnail',
      tags: ['Videos'],
      summary: 'Upload a thumbnail',
      description:
        'The thumbnail is the poster that appears in the player window before video playback begins.\nThis endpoint allows you to upload an image for the thumbnail.\nTo select a still frame from the video using a time stamp, use [Pick a Thumbnail](https://docs.api.video/reference#patch_videos-videoid-thumbnail) to pick a time in the video. \nNote: There may be a short delay before the new thumbnail is delivered to our CDN.\nTutorials using [Thumbnail upload](https://api.video/blog/endpoints/videos-upload-a-thumbnail).',
      successDescription: 'Success',
    })
    .input(v.object({ videoId: v.string() }))
    .output(VideoSchema),
  patchVideosVideoIdThumbnail: oc
    .route({
      method: 'PATCH',
      path: '/videos/{videoId}/thumbnail',
      tags: ['Videos'],
      summary: 'Pick a thumbnail',
      description:
        "Pick a thumbnail from the given time code. If you'd like to upload an image for your thumbnail, use the [Upload a Thumbnail](https://docs.api.video/reference#post_videos-videoid-thumbnail) endpoint. There may be a short delay for the thumbnail to update.\nTutorials using [Thumbnail picking](https://api.video/blog/endpoints/video-pick-a-thumbnail).",
      successDescription: 'Success',
    })
    .input(
      v.object({
        videoId: v.string(),
        timecode: v.pipe(
          v.pipe(v.string(), v.regex(/00:00:00.00/)),
          v.description(
            'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
          ),
        ),
      }),
    )
    .output(VideoSchema),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'List all webhooks',
      description:
        'Requests to this endpoint return a list of your webhooks (with all their details). You can filter what the webhook list that the API returns using the parameters described below.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        events: v.optional(v.string()),
        currentPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(WebhooksListResponseSchema),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description:
        'Webhooks can push notifications to your server, rather than polling api.video for changes. We currently offer four events: \n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
      successStatus: 201,
    })
    .input(WebhooksCreatePayloadSchema)
    .output(WebhookSchema),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Show Webhook details',
      description: 'This call provides the same JSON information provided on Webjhook creation.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookId: v.string() }))
    .output(WebhookSchema),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Delete a Webhook',
      description: 'This endpoint will delete the indicated webhook.',
      successStatus: 204,
    })
    .input(v.object({ webhookId: v.string() })),
}
