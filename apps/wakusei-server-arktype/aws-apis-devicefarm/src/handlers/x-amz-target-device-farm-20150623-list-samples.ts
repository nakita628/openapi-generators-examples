import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListSamplesResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListSamples = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListSamples',
    description: 'Gets information about samples, given an AWS Device Farm job ARN.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      arn: type(AmazonResourceNameSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the job used to list samples.'),
      ),
    }),
  )
  .output(ListSamplesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
