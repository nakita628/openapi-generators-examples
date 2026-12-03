import { os } from '@orpc/server'
import * as v from 'valibot'
import { AdvancedStatsClicksSchema } from '../components'

export const getBrowsersStats = os
  .route({
    method: 'GET',
    path: '/browsers/stats',
    tags: ['Stats'],
    summary: 'Retrieve email statistics by browser.',
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by browser type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
  })
  .input(
    v.object({
      browsers: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      start_date: v.string(),
      end_date: v.optional(v.string()),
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
                  metrics: AdvancedStatsClicksSchema,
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
