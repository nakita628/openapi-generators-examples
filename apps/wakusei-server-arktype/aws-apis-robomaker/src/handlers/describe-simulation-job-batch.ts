import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeSimulationJobBatchResponseSchema } from '../components'

export const postDescribeSimulationJobBatch = os
  .route({
    method: 'POST',
    path: '/describeSimulationJobBatch',
    description: 'Describes a simulation job batch.',
    successDescription: 'Success',
  })
  .input(
    type({
      batch: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The id of the batch to describe.'),
    }),
  )
  .output(DescribeSimulationJobBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
