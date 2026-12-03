import { os } from '@orpc/server'
import { type } from 'arktype'
import { AdvancedStatsOpensSchema } from '../components'

export const getDevicesStats = os
  .route({
    method: 'GET',
    path: '/devices/stats',
    tags: ['Stats'],
    summary: 'Retrieve email statistics by device type.',
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by the device type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Device Types\n| **Device** | **Description** | **Example** |\n|---|---|---|\n| Desktop | Email software on desktop computer. | I.E., Outlook, Sparrow, or Apple Mail. |\n| Webmail |\tA web-based email client. | I.E., Yahoo, Google, AOL, or Outlook.com. |\n| Phone | A smart phone. | iPhone, Android, Blackberry, etc.\n| Tablet | A tablet computer. | iPad, android based tablet, etc. |\n| Other | An unrecognized device. |\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': type("'day' | 'week' | 'month'"),
      start_date: type('string'),
      'end_date?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'date?': type('string').describe('The date that the statistics were gathered.'),
        'stats?': type(
          type({
            'metrics?': AdvancedStatsOpensSchema,
            'name?': type('string').describe('The name of the specific segmentation.'),
            'type?': type('string').describe('The type of segmentation.'),
          }),
        )
          .array()
          .describe('The list of statistics.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
