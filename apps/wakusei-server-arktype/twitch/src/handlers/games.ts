import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetGamesResponseSchema, GetTopGamesResponseSchema } from '../components'

export const getGamesTop = os
  .route({
    method: 'GET',
    path: '/games/top',
    tags: ['Games'],
    summary: 'Gets information about all broadcasts on Twitch.',
    description:
      'Gets information about all broadcasts on Twitch.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the list of broadcasts.',
  })
  .input(
    type({
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(GetTopGamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGames = os
  .route({
    method: 'GET',
    path: '/games',
    tags: ['Games'],
    summary: 'Gets information about specified games.',
    description:
      'Gets information about specified categories or games.\n\nYou may get up to 100 categories or games by specifying their ID or name. You may specify all IDs, all names, or a combination of IDs and names. If you specify a combination of IDs and names, the total number of IDs and names must not exceed 100.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the specified games.',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'igdb_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(GetGamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
