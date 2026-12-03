import { os } from '@orpc/server'
import * as v from 'valibot'
import { ContinuousExportIdsSchema, DescribeContinuousExportsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    description:
      'Lists exports as specified by ID. All continuous exports associated with your user account can be listed if you call <code>DescribeContinuousExports</code> as is without passing any parameters.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      exportIds: v.optional(
        v.intersect([
          ContinuousExportIdsSchema,
          v.pipe(v.any(), v.description('The unique IDs assigned to the exports.')),
        ]),
      ),
    }),
  )
  .output(DescribeContinuousExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
