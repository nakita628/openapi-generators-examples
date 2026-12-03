import { os } from '@orpc/server'
import * as v from 'valibot'
import { BillableMetricObjectSchema } from '../components'

export const postBillableMetricCreated = os
  .route({
    method: 'POST',
    path: '/billable_metric_created',
    summary: 'A new billable metric has been created',
    description: 'A new billable metric has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    v.object({
      webhook_type: v.literal('billable_metric.created'),
      object_type: v.literal('billable_metric'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      billable_metric: BillableMetricObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
