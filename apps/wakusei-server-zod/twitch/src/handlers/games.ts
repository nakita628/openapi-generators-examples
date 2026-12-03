import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
    z.object({
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      igdb_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(GetGamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
