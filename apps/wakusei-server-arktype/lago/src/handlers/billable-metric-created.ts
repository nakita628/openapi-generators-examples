import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'billable_metric.created'",
      object_type: "'billable_metric'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      billable_metric: BillableMetricObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
