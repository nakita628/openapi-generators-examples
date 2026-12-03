import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeSimulationJobBatchResponseSchema } from '../components'

export const postDescribeSimulationJobBatch = os
  .route({
    method: 'POST',
    path: '/describeSimulationJobBatch',
    description: 'Describes a simulation job batch.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      batch: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The id of the batch to describe.'),
      ),
    }),
  )
  .output(DescribeSimulationJobBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
