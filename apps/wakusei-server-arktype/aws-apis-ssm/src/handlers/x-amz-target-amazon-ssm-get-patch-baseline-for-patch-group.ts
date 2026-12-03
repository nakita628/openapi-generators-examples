import { os } from '@orpc/server'
import {
  GetPatchBaselineForPatchGroupRequestSchema,
  GetPatchBaselineForPatchGroupResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
    description: 'Retrieves the patch baseline that should be used for the specified patch group.',
    successDescription: 'Success',
  })
  .input(GetPatchBaselineForPatchGroupRequestSchema)
  .output(GetPatchBaselineForPatchGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
