import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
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
