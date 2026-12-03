import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateStreamMarkerBodySchema,
  CreateStreamMarkerResponseSchema,
  GetFollowedStreamsResponseSchema,
  GetStreamKeyResponseSchema,
  GetStreamMarkersResponseSchema,
  GetStreamTagsResponseSchema,
  GetStreamsResponseSchema,
} from '../components'

export const getStreamsKey = os
  .route({
    method: 'GET',
    path: '/streams/key',
    tags: ['Streams'],
    summary: 'Gets the channel’s stream key.',
    description:
      'Gets the channel’s stream key.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:stream\\_key** scope.',
    successDescription: 'Successfully retrieved the stream’s key.',
  })
  .input(type({ broadcaster_id: type('string') }))
  .output(GetStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreams = os
  .route({
    method: 'GET',
    path: '/streams',
    tags: ['Streams'],
    summary: 'Gets a list of all streams.',
    description:
      'Gets a list of all streams. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the list of streams.',
  })
  .input(
    type({
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'user_login?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'game_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'type?': type("'all' | 'live'"),
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'before?': type('string'),
      'after?': type('string'),
    }),
  )
  .output(GetStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreamsFollowed = os
  .route({
    method: 'GET',
    path: '/streams/followed',
    tags: ['Streams'],
    summary: 'Gets the list of broadcasters that the user follows and that are streaming live.',
    description:
      'Gets the list of broadcasters that the user follows and that are streaming live.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:follows** scope.',
    successDescription:
      'Successfully retrieved the list of broadcasters that the user follows and that are streaming live.',
  })
  .input(
    type({
      user_id: type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
    }),
  )
  .output(GetFollowedStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreamsMarkers = os
  .route({
    method: 'GET',
    path: '/streams/markers',
    tags: ['Streams'],
    summary:
      'Gets a list of markers from the user’s most recent stream or from the specified VOD/video.',
    description:
      'Gets a list of markers from the user’s most recent stream or from the specified VOD/video. A marker is an arbitrary point in a live stream that the broadcaster or editor marked, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **channel:manage:broadcast** scope.',
    successDescription: 'Successfully retrieved the list of markers.',
  })
  .input(
    type({
      'user_id?': type('string'),
      'video_id?': type('string'),
      'first?': type('string'),
      'before?': type('string'),
      'after?': type('string'),
    }),
  )
  .output(GetStreamMarkersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStreamsMarkers = os
  .route({
    method: 'POST',
    path: '/streams/markers',
    tags: ['Streams'],
    summary: 'Adds a marker to a live stream.',
    description:
      'Adds a marker to a live stream. A marker is an arbitrary point in a live stream that the broadcaster or editor wants to mark, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\nYou may not add markers:\n\n* If the stream is not live.\n* If the stream has not enabled video on demand (VOD).\n* If the stream is a rerun of a past broadcast.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:broadcast** scope.',
    successDescription: 'Successfully created the marker.',
  })
  .input(CreateStreamMarkerBodySchema)
  .output(CreateStreamMarkerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreamsTags = os
  .route({
    method: 'GET',
    path: '/streams/tags',
    tags: ['Tags'],
    summary: 'Gets the list of stream tags that the broadcaster or Twitch added to their channel.',
    description:
      '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response. If you use this endpoint, please update your code to use [Get Channel Information](https://dev.twitch.tv/docs/api/reference#get-channel-information).\n\nGets the list of stream tags that the broadcaster or Twitch added to their channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    deprecated: true,
    successDescription: 'Successfully retrieved the list of tags.',
  })
  .input(type({ broadcaster_id: type('string') }))
  .output(GetStreamTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
