import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetAllStreamTagsResponseSchema } from '../components'

export const getTagsStreams = os
  .route({
    method: 'GET',
    path: '/tags/streams',
    tags: ['Tags'],
    summary:
      'Gets the list of all stream tags that Twitch defines. You can also filter the list by one or more tag IDs.',
    description:
      '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response.\n\nGets a list of all stream tags that Twitch defines. The broadcaster may apply any of these to their channel except automatic tags. For an online list of the possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    deprecated: true,
    successDescription: 'Successfully retrieved the list of tags.',
  })
  .input(
    type({
      'tag_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
    }),
  )
  .output(GetAllStreamTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
