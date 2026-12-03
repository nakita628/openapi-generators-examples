import { os } from '@orpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListRunsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListRuns',
    description: 'Gets information about runs, given an AWS Device Farm project ARN.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
          ),
        ),
      ]),
    }),
  )
  .output(ListRunsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
