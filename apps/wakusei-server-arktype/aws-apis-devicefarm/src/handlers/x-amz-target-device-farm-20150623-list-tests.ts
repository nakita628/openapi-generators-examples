import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTestsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListTests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTests',
    description: 'Gets information about tests in a given test suite.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      arn: type(AmazonResourceNameSchema).and(
        type('unknown').describe("The test suite's Amazon Resource Name (ARN)."),
      ),
    }),
  )
  .output(ListTestsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
