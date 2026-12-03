import { os } from '@orpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListTestsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListTests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTests',
    description: 'Gets information about tests in a given test suite.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The test suite's Amazon Resource Name (ARN).")),
      ]),
    }),
  )
  .output(ListTestsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
