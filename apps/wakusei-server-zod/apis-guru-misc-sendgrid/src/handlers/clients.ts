import { os } from '@orpc/server'
import * as z from 'zod'
import { AdvancedStatsOpensSchema } from '../components'

export const getClientsStats = os
  .route({
    method: 'GET',
    path: '/clients/stats',
    tags: ['Stats'],
    summary: 'Retrieve email statistics by client type.',
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
  })
  .input(
    z.object({
      start_date: z.string(),
      end_date: z.string().exactOptional(),
      aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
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
              metrics: AdvancedStatsOpensSchema.exactOptional(),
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

export const getClientsClientTypeStats = os
  .route({
    method: 'GET',
    path: '/clients/{client_type}/stats',
    tags: ['Stats'],
    summary: 'Retrieve stats by a specific client type.',
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by a specific client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Client Types\n- phone\n- tablet\n- webmail\n- desktop\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
  })
  .input(
    z.object({
      client_type: z.enum(['phone', 'tablet', 'webmail', 'desktop']),
      start_date: z.string(),
      end_date: z.string().exactOptional(),
      aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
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
              metrics: AdvancedStatsOpensSchema.exactOptional(),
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
