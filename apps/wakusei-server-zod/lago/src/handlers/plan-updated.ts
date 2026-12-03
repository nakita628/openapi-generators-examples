import { os } from '@orpc/server'
import * as z from 'zod'
import { PlanObjectSchema } from '../components'

export const postPlanUpdated = os
  .route({
    method: 'POST',
    path: '/plan_updated',
    summary: 'A plan has been updated',
    description: 'A plan has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('plan.updated'),
      object_type: z.literal('plan'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      plan: PlanObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
