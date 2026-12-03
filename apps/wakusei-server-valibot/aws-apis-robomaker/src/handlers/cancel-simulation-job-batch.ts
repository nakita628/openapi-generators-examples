import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      batch: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The id of the batch to cancel.'),
      ),
    }),
  )
  .output(CancelSimulationJobBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
