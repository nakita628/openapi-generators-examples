import { os } from '@orpc/server'
import * as z from 'zod'
import { AdvancedStatsClicksOpensSchema } from '../components'

export const getGeoStats = os
  .route({
    method: 'GET',
    path: '/geo/stats',
    tags: ['Stats'],
    summary: 'Retrieve email statistics by country and state/province.',
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by country and state/province.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [User Guide](https://sendgrid.com/docs/User_Guide/Statistics/index.html).',
  })
  .input(
    z.object({
      country: z.enum(['US', 'CA']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      start_date: z.string(),
      end_date: z.string().exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        date: z
          .string()
          .meta({ description: 'The date that the statistics were gathered.' })
          .exactOptional(),
        stats: z
          .array(
            z.object({
              metrics: AdvancedStatsClicksOpensSchema.exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the specific segmentation.' })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
            }),
          )
          .meta({ description: 'The list of statistics.' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
