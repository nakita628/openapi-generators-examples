import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, BatchDescribeSimulationJobResponseSchema } from '../components'

export const postBatchDescribeSimulationJob = os
  .route({
    method: 'POST',
    path: '/batchDescribeSimulationJob',
    description: 'Describes one or more simulation jobs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      jobs: z
        .array(ArnSchema)
        .min(1)
        .max(100)
        .meta({
          description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
        }),
    }),
  )
  .output(BatchDescribeSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
