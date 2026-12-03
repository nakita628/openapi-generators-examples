import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      batch_id: type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The unique identifier for the batch of usage events processed.\n'),
      failed_events: 'unknown[]',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
