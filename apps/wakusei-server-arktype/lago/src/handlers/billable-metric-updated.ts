import { os } from '@orpc/server'
import { type } from 'arktype'
import { BillableMetricObjectSchema } from '../components'

export const postBillableMetricUpdated = os
  .route({
    method: 'POST',
    path: '/billable_metric_updated',
    summary: 'A billable metric has been updated',
    description: 'A billable metric has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'billable_metric.updated'",
      object_type: "'billable_metric'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      billable_metric: BillableMetricObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
