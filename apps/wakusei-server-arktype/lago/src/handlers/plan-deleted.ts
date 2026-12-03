import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlanObjectSchema } from '../components'

export const postPlanDeleted = os
  .route({
    method: 'POST',
    path: '/plan_deleted',
    summary: 'A plan has been deleted',
    description: 'A plan has been deleted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'plan.deleted'",
      object_type: "'plan'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      plan: PlanObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
