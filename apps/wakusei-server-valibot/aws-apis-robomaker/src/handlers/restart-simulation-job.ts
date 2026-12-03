import { os } from '@orpc/server'
import * as v from 'valibot'
import { RestartSimulationJobResponseSchema } from '../components'

export const postRestartSimulationJob = os
  .route({
    method: 'POST',
    path: '/restartSimulationJob',
    description: 'Restarts a running simulation job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the simulation job.'),
      ),
    }),
  )
  .output(RestartSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
