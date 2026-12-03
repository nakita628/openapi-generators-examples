import { os } from '@orpc/server'
import {
  DeregisterPatchBaselineForPatchGroupRequestSchema,
  DeregisterPatchBaselineForPatchGroupResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
    description: 'Removes a patch group from a patch baseline.',
    successDescription: 'Success',
  })
  .input(DeregisterPatchBaselineForPatchGroupRequestSchema)
  .output(DeregisterPatchBaselineForPatchGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
