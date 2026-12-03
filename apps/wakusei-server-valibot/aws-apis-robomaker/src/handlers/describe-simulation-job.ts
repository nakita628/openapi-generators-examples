import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeSimulationJobResponseSchema } from '../components'

export const postDescribeSimulationJob = os
  .route({
    method: 'POST',
    path: '/describeSimulationJob',
    description: 'Describes a simulation job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the simulation job to be described.'),
      ),
    }),
  )
  .output(DescribeSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
