import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      batch: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The id of the batch to cancel.'),
    }),
  )
  .output(CancelSimulationJobBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
