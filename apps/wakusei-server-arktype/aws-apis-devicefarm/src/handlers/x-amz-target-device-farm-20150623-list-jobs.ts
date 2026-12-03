import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListJobsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListJobs',
    description: 'Gets information about jobs for a given test run.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      arn: type(AmazonResourceNameSchema).and(
        type('unknown').describe("The run's Amazon Resource Name (ARN)."),
      ),
    }),
  )
  .output(ListJobsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
