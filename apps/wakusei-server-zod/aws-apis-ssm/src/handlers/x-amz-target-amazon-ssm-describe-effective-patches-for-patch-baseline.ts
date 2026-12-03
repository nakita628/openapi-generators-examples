import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaselineIdSchema,
  DescribeEffectivePatchesForPatchBaselineResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
    description:
      'Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      BaselineId: z.intersection(
        BaselineIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the patch baseline to retrieve the effective patches for.',
          }),
      ),
    }),
  )
  .output(DescribeEffectivePatchesForPatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
