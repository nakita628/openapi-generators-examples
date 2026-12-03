import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListSuitesResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListSuites = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListSuites',
    description: 'Gets information about test suites for a given job.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      arn: type(AmazonResourceNameSchema).and(
        type('unknown').describe("The job's Amazon Resource Name (ARN)."),
      ),
    }),
  )
  .output(ListSuitesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
