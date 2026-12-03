import { os } from '@orpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListRunsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListRuns',
    description: 'Gets information about runs, given an AWS Device Farm project ARN.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      arn: type(AmazonResourceNameSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
        ),
      ),
    }),
  )
  .output(ListRunsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
