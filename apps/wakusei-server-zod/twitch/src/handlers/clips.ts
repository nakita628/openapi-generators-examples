import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateClipResponseSchema,
  GetClipsDownloadResponseSchema,
  GetClipsResponseSchema,
} from '../components'

export const getClips = os
  .route({
    method: 'GET',
    path: '/clips',
    tags: ['Clips'],
    summary: 'Gets one or more video clips.',
    description:
      'Gets one or more video clips that were captured from streams. For information about clips, see [How to use clips](https://help.twitch.tv/s/article/how-to-use-clips).\n\nWhen using pagination for clips, note that the maximum number of results returned over multiple requests will be approximately 1,000\\. If additional results are necessary, paginate over different query parameters such as multiple `started_at` and `ended_at` timeframes to refine the search.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nThe _id_, _game\\_id_, and _broadcaster\\_id_ query parameters are mutually exclusive.',
    successDescription: 'Successfully retrieved the list of video clips.',
  })
  .input(
    z.object({
      broadcaster_id: z.string().exactOptional(),
      game_id: z.string().exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      started_at: z.iso.datetime({ offset: true }).exactOptional(),
      ended_at: z.iso.datetime({ offset: true }).exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      before: z.string().exactOptional(),
      after: z.string().exactOptional(),
      is_featured: z.stringbool().exactOptional(),
    }),
  )
  .output(GetClipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClips = os
  .route({
    method: 'POST',
    path: '/clips',
    tags: ['Clips'],
    summary: 'Creates a clip from the broadcaster’s stream.',
    description:
      'Creates a clip from the broadcaster’s stream.\n\nThis API captures up to 90 seconds of the broadcaster’s stream. The 90 seconds spans the point in the stream from when you called the API. For example, if you call the API at the 4:00 minute mark, the API captures from approximately the 2:35 mark to approximately the 4:05 minute mark. Twitch tries its best to capture 90 seconds of the stream, but the actual length may be less. This may occur if you begin capturing the clip near the beginning or end of the stream.\n\nBy default, Twitch publishes up to the last 30 seconds of the 90 seconds window and provides a default title for the clip. To specify the title and the portion of the 90 seconds window that’s used for the clip, use the URL in the response’s `edit_url` field. You can specify a clip that’s from 5 seconds to 60 seconds in length. The URL is valid for up to 24 hours or until the clip is published, whichever comes first.\n\nCreating a clip is an asynchronous process that can take a short amount of time to complete. To determine whether the clip was successfully created, call [Get Clips](https://dev.twitch.tv/docs/api/reference#get-clips) using the clip ID that this request returned. If Get Clips returns the clip, the clip was successfully created. If after 60 seconds Get Clips hasn’t returned the clip, assume it failed.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **clips:edit** scope.',
    successStatus: 202,
    successDescription: 'Successfully started the clip process.',
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      title: z.string().exactOptional(),
      duration: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
    }),
  )
  .output(CreateClipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClipsDownloads = os
  .route({
    method: 'GET',
    path: '/clips/downloads',
    tags: ['Clips'],
    summary: 'NEW Provides URLs to download the video file(s) for the specified clips.',
    description:
      'NEW Provides URLs to download the video file(s) for the specified clips. For information about clips, see [How to use clips](https://help.twitch.tv/s/article/how-to-use-clips). These links are temporary and should have a long-term expectation to expire.\n\n**Rate Limits**: Limited to 100 requests per minute.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `editor:manage:clips` or `channel:manage:clips` scope.',
    successDescription: 'Successfully retrieved the clip download URL(s).',
  })
  .input(
    z.object({
      editor_id: z.string(),
      broadcaster_id: z.string(),
      clip_id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(GetClipsDownloadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
