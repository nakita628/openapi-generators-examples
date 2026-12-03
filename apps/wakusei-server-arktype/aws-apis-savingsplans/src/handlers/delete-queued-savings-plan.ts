import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteQueuedSavingsPlanResponseSchema } from '../components'

export const postDeleteQueuedSavingsPlan = os
  .route({
    method: 'POST',
    path: '/DeleteQueuedSavingsPlan',
    description: 'Deletes the queued purchase for the specified Savings Plan.',
    successDescription: 'Success',
  })
  .input(type({ savingsPlanId: type('string').describe('The ID of the Savings Plan.') }))
  .output(DeleteQueuedSavingsPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
