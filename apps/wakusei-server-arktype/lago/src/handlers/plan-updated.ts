import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'plan.updated'",
      object_type: "'plan'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      plan: PlanObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
