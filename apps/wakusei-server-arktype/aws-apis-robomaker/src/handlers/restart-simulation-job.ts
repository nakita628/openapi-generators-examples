import { os } from '@orpc/server'
import { type } from 'arktype'
import { RestartSimulationJobResponseSchema } from '../components'

export const postRestartSimulationJob = os
  .route({
    method: 'POST',
    path: '/restartSimulationJob',
    description: 'Restarts a running simulation job.',
    successDescription: 'Success',
  })
  .input(
    type({
      job: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (ARN) of the simulation job.'),
    }),
  )
  .output(RestartSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
