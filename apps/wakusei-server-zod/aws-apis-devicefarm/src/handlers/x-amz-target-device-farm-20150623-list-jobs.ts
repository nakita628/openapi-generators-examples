import { os } from '@orpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListJobsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListJobs',
    description: 'Gets information about jobs for a given test run.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      arn: z.intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: "The run's Amazon Resource Name (ARN)." }),
      ),
    }),
  )
  .output(ListJobsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
