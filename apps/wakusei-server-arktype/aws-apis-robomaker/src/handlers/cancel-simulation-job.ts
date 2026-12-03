import { os } from '@orpc/server'
import { type } from 'arktype'
import { CancelSimulationJobResponseSchema } from '../components'

export const postCancelSimulationJob = os
  .route({
    method: 'POST',
    path: '/cancelSimulationJob',
    description: 'Cancels the specified simulation job.',
    successDescription: 'Success',
  })
  .input(
    type({
      job: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The simulation job ARN to cancel.'),
    }),
  )
  .output(CancelSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
