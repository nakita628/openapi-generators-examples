import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      start_date: v.string(),
      end_date: v.optional(v.string()),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
          stats: v.pipe(
            v.array(
              v.partial(
                v.object({
                  metrics: AdvancedStatsOpensSchema,
                  name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                  type: v.pipe(v.string(), v.description('The type of segmentation.')),
                }),
              ),
            ),
            v.description('The list of statistics.'),
          ),
        }),
      ),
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
    v.object({
      client_type: v.picklist(['phone', 'tablet', 'webmail', 'desktop']),
      start_date: v.string(),
      end_date: v.optional(v.string()),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          date: v.pipe(v.string(), v.description('The date that the statistics were gathered.')),
          stats: v.pipe(
            v.array(
              v.partial(
                v.object({
                  metrics: AdvancedStatsOpensSchema,
                  name: v.pipe(v.string(), v.description('The name of the specific segmentation.')),
                  type: v.pipe(v.string(), v.description('The type of segmentation.')),
                }),
              ),
            ),
            v.description('The list of statistics.'),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
