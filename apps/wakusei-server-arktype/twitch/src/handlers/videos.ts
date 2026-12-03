import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      editor_id: type('string'),
      broadcaster_id: type('string'),
      vod_id: type('string'),
      vod_offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      title: type('string'),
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
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'user_id?': type('string'),
      'game_id?': type('string'),
      'language?': type('string'),
      'period?': type("'all' | 'day' | 'month' | 'week'"),
      'sort?': type("'time' | 'trending' | 'views'"),
      'type?': type("'all' | 'archive' | 'highlight' | 'upload'"),
      'first?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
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
    type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(DeleteVideosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
