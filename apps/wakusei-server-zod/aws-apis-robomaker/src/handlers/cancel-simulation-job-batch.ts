import { os } from '@orpc/server'
import * as z from 'zod'
import { CancelSimulationJobBatchResponseSchema } from '../components'

export const postCancelSimulationJobBatch = os
  .route({
    method: 'POST',
    path: '/cancelSimulationJobBatch',
    description:
      'Cancels a simulation job batch. When you cancel a simulation job batch, you are also cancelling all of the active simulation jobs created as part of the batch. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      batch: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The id of the batch to cancel.' }),
    }),
  )
  .output(CancelSimulationJobBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
