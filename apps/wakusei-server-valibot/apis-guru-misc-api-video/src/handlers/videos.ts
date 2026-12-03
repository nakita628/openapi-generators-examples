import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CaptionsListResponseSchema,
  ChapterSchema,
  ChaptersListResponseSchema,
  MetadataSchema,
  SubtitleSchema,
  VideoCreatePayloadSchema,
  VideoSchema,
  VideosListResponseSchema,
  VideostatusSchema,
} from '../components'

export const getVideos = os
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
  .output(VideosListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideos = os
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
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoId = os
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
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoId = os
  .route({
    method: 'DELETE',
    path: '/videos/{videoId}',
    tags: ['Videos'],
    summary: 'Delete a video',
    description:
      'If you do not need a video any longer, you can send a request to delete it. All you need is the videoId. Tutorials using [video deletion](https://api.video/blog/endpoints/video-delete).',
    successStatus: 204,
  })
  .input(v.object({ videoId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoId = os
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
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdCaptions = os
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
  .output(CaptionsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdCaptionsLanguage = os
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
  .output(SubtitleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdCaptionsLanguage = os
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
  .output(SubtitleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdCaptionsLanguage = os
  .route({
    method: 'DELETE',
    path: '/videos/{videoId}/captions/{language}',
    tags: ['Captions'],
    summary: 'Delete a caption',
    description:
      'Delete a caption in a specific language by providing the video ID for the video you want to delete the caption from and the language the caption is in.',
    successStatus: 204,
  })
  .input(v.object({ videoId: v.string(), language: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoIdCaptionsLanguage = os
  .route({
    method: 'PATCH',
    path: '/videos/{videoId}/captions/{language}',
    tags: ['Captions'],
    summary: 'Update caption',
    description: 'To have the captions on automatically, use this PATCH to set default: true.',
    successDescription: 'Success',
  })
  .input(v.object({ videoId: v.string(), language: v.string(), default: v.optional(v.boolean()) }))
  .output(SubtitleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdChapters = os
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
  .output(ChaptersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdChaptersLanguage = os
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
  .output(ChapterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdChaptersLanguage = os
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
  .output(ChapterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdChaptersLanguage = os
  .route({
    method: 'DELETE',
    path: '/videos/{videoId}/chapters/{language}',
    tags: ['Chapters'],
    summary: 'Delete a chapter',
    successStatus: 204,
  })
  .input(v.object({ videoId: v.string(), language: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdSource = os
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
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdStatus = os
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
  .output(VideostatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdThumbnail = os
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
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoIdThumbnail = os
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
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
