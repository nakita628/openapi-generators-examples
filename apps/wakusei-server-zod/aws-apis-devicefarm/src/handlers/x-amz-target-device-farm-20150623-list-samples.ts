import { os } from '@orpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListSamplesResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListSamples = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListSamples',
    description: 'Gets information about samples, given an AWS Device Farm job ARN.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      arn: z.intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the job used to list samples.' }),
      ),
    }),
  )
  .output(ListSamplesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
