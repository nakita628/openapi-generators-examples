import { os } from '@orpc/server'
import * as z from 'zod'
import { UsageEventSchema } from '../components'

export const postUsageEvents = os
  .route({
    method: 'POST',
    path: '/usage_events',
    tags: ['usage_events'],
    summary: 'Ingest a usage event',
    description:
      'This endpoint ingests a usage event into Chargebee.  \n**See also**\n\n* [Limits for Usage-based Billing in Chargebee](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages#usage-based-billing-limits)\n',
  })
  .output(
    z
      .object({
        usage_event: UsageEventSchema.meta({
          description: 'Resource object representing usage_event\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
