import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateClipFromVODResponseSchema,
  DeleteVideosResponseSchema,
  GetVideosResponseSchema,
} from '../components'

export const postVideosClips = os
  .route({
    method: 'POST',
    path: '/videos/clips',
    tags: ['Clips'],
    summary: 'NEW Creates a clip from the broadcaster’s VOD.',
    description:
      'NEW Creates a clip from a broadcaster’s VOD on behalf of the broadcaster or an editor of the channel. Since a live stream is actively creating a VOD, this endpoint can also be used to create a clip from earlier in the current stream.\n\nThe duration of a clip can be from 5 seconds to 60 seconds in length, with a default of 30 seconds if not specified.\n\n`vod_offset` indicates where the clip will end. In other words, the clip will start at (`vod_offset` \\- `duration`) and end at `vod_offset`. This means that the value of `vod_offset` must greater than or equal to the value of `duration`.\n\nThe URL in the response’s `edit_url` field allows you to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to social platforms.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **editor:manage:clips** or **channel:manage:clips** scope.',
    successStatus: 202,
    successDescription: 'Successfully started the clip process.',
  })
  .input(
    v.object({
      editor_id: v.string(),
      broadcaster_id: v.string(),
      vod_id: v.string(),
      vod_offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      duration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      title: v.string(),
    }),
  )
  .output(CreateClipFromVODResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideos = os
  .route({
    method: 'GET',
    path: '/videos',
    tags: ['Videos'],
    summary: 'Gets information about one or more published videos.',
    description:
      'Gets information about one or more published videos. You may get videos by ID, by user, or by game/category.\n\nYou may apply several filters to get a subset of the videos. The filters are applied as an AND operation to each video. For example, if _language_ is set to ‘de’ and _game\\_id_ is set to 21779, the response includes only videos that show playing League of Legends by users that stream in German. The filters apply only if you get videos by user ID or game ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the list of videos.',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      user_id: v.optional(v.string()),
      game_id: v.optional(v.string()),
      language: v.optional(v.string()),
      period: v.optional(v.picklist(['all', 'day', 'month', 'week'])),
      sort: v.optional(v.picklist(['time', 'trending', 'views'])),
      type: v.optional(v.picklist(['all', 'archive', 'highlight', 'upload'])),
      first: v.optional(v.string()),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(GetVideosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideos = os
  .route({
    method: 'DELETE',
    path: '/videos',
    tags: ['Videos'],
    summary: 'Deletes one or more videos.',
    description:
      'Deletes one or more videos. You may delete past broadcasts, highlights, or uploads.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:videos** scope.',
    successDescription: 'Successfully deleted the list of videos.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(DeleteVideosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
