import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeSimulationJobBatchResponseSchema } from '../components'

export const postDescribeSimulationJobBatch = os
  .route({
    method: 'POST',
    path: '/describeSimulationJobBatch',
    description: 'Describes a simulation job batch.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      batch: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The id of the batch to describe.' }),
    }),
  )
  .output(DescribeSimulationJobBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
