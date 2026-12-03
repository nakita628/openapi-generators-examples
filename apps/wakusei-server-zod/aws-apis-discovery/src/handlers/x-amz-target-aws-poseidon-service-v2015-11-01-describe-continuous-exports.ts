import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      exportIds: z
        .intersection(
          ContinuousExportIdsSchema,
          z.any().meta({ description: 'The unique IDs assigned to the exports.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeContinuousExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
