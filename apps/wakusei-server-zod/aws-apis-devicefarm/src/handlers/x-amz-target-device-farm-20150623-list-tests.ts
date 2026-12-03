import { os } from '@orpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListTestsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListTests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTests',
    description: 'Gets information about tests in a given test suite.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      arn: z.intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: "The test suite's Amazon Resource Name (ARN)." }),
      ),
    }),
  )
  .output(ListTestsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
