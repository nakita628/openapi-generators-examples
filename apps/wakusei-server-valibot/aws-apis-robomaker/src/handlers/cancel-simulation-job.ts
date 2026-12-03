import { os } from '@orpc/server'
import * as v from 'valibot'
import { CancelSimulationJobResponseSchema } from '../components'

export const postCancelSimulationJob = os
  .route({
    method: 'POST',
    path: '/cancelSimulationJob',
    description: 'Cancels the specified simulation job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The simulation job ARN to cancel.'),
      ),
    }),
  )
  .output(CancelSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
