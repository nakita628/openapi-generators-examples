import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('billable_metric.updated'),
      object_type: z.literal('billable_metric'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      billable_metric: BillableMetricObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
