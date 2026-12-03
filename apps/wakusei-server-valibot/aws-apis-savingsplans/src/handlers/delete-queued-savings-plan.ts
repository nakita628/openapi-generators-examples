import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteQueuedSavingsPlanResponseSchema } from '../components'

export const postDeleteQueuedSavingsPlan = os
  .route({
    method: 'POST',
    path: '/DeleteQueuedSavingsPlan',
    description: 'Deletes the queued purchase for the specified Savings Plan.',
    successDescription: 'Success',
  })
  .input(
    v.object({ savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')) }),
  )
  .output(DeleteQueuedSavingsPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
