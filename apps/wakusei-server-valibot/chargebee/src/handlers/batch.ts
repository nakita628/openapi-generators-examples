import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBatchUsageEvents = os
  .route({
    method: 'POST',
    path: '/batch/usage_events',
    tags: ['batch'],
    summary: 'Ingest usage events in batch',
    description:
      'This endpoint ingests a batch of usage events into Chargebee.  \n**Note**\n: - You can ingest **500** events in a batch ingestion.  \n**See also**\n\n* [Limits for Usage-based Billing in Chargebee](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages#usage-based-billing-limits)\n',
  })
  .output(
    v.pipe(
      v.object({
        batch_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('The unique identifier for the batch of usage events processed.\n'),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        failed_events: v.pipe(
          v.array(v.pipe(v.any(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
