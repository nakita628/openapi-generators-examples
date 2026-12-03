import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.object({
        usage_event: v.pipe(
          UsageEventSchema,
          v.description('Resource object representing usage_event\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
