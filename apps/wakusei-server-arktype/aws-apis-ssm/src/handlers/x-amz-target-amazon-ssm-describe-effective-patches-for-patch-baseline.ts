import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      BaselineId: type(BaselineIdSchema).and(
        type('unknown').describe(
          'The ID of the patch baseline to retrieve the effective patches for.',
        ),
      ),
    }),
  )
  .output(DescribeEffectivePatchesForPatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
