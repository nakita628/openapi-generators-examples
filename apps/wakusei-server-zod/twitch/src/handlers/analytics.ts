import { os } from '@orpc/server'
import * as z from 'zod'
import { GetExtensionAnalyticsResponseSchema, GetGameAnalyticsResponseSchema } from '../components'

export const getAnalyticsExtensions = os
  .route({
    method: 'GET',
    path: '/analytics/extensions',
    tags: ['Analytics'],
    summary: 'Gets an analytics report for one or more extensions.',
    description:
      'Gets an analytics report for one or more extensions. The response contains the URLs used to download the reports (CSV files). [Learn More](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:extensions** scope.',
    successDescription: "Successfully retrieved the broadcaster's analytics reports.",
  })
  .input(
    z.object({
      extension_id: z.string().exactOptional(),
      type: z.literal('overview_v2').exactOptional(),
      started_at: z.iso.datetime({ offset: true }).exactOptional(),
      ended_at: z.iso.datetime({ offset: true }).exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(GetExtensionAnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsGames = os
  .route({
    method: 'GET',
    path: '/analytics/games',
    tags: ['Analytics'],
    summary: 'Gets an analytics report for one or more games.',
    description:
      'Gets an analytics report for one or more games. The response contains the URLs used to download the reports (CSV files). [Learn more](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:games** scope.',
    successDescription: 'Successfully retrieved the broadcaster’s analytics reports.',
  })
  .input(
    z.object({
      game_id: z.string().exactOptional(),
      type: z.literal('overview_v2').exactOptional(),
      started_at: z.iso.datetime({ offset: true }).exactOptional(),
      ended_at: z.iso.datetime({ offset: true }).exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(GetGameAnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
