import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeSimulationJobResponseSchema } from '../components'

export const postDescribeSimulationJob = os
  .route({
    method: 'POST',
    path: '/describeSimulationJob',
    description: 'Describes a simulation job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description: 'The Amazon Resource Name (ARN) of the simulation job to be described.',
        }),
    }),
  )
  .output(DescribeSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
