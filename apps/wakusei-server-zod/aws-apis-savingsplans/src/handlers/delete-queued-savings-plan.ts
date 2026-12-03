import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteQueuedSavingsPlanResponseSchema } from '../components'

export const postDeleteQueuedSavingsPlan = os
  .route({
    method: 'POST',
    path: '/DeleteQueuedSavingsPlan',
    description: 'Deletes the queued purchase for the specified Savings Plan.',
    successDescription: 'Success',
  })
  .input(
    z.object({ savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }) }),
  )
  .output(DeleteQueuedSavingsPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
