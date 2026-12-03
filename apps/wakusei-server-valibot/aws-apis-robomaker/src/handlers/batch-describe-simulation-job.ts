import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, BatchDescribeSimulationJobResponseSchema } from '../components'

export const postBatchDescribeSimulationJob = os
  .route({
    method: 'POST',
    path: '/batchDescribeSimulationJob',
    description: 'Describes one or more simulation jobs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobs: v.pipe(
        v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
        v.description('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
      ),
    }),
  )
  .output(BatchDescribeSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
