import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, BatchDescribeSimulationJobResponseSchema } from '../components'

export const postBatchDescribeSimulationJob = os
  .route({
    method: 'POST',
    path: '/batchDescribeSimulationJob',
    description: 'Describes one or more simulation jobs.',
    successDescription: 'Success',
  })
  .input(
    type({
      jobs: type(type(ArnSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
    }),
  )
  .output(BatchDescribeSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
