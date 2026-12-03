import { os } from '@orpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListSuitesResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListSuites = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListSuites',
    description: 'Gets information about test suites for a given job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      arn: z.intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: "The job's Amazon Resource Name (ARN)." }),
      ),
    }),
  )
  .output(ListSuitesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
