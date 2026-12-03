import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeSimulationJobResponseSchema } from '../components'

export const postDescribeSimulationJob = os
  .route({
    method: 'POST',
    path: '/describeSimulationJob',
    description: 'Describes a simulation job.',
    successDescription: 'Success',
  })
  .input(
    type({
      job: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (ARN) of the simulation job to be described.'),
    }),
  )
  .output(DescribeSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
