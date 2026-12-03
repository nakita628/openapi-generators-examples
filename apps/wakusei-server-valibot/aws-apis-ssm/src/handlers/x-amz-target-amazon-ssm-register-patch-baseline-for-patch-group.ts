import { os } from '@orpc/server'
import {
  RegisterPatchBaselineForPatchGroupRequestSchema,
  RegisterPatchBaselineForPatchGroupResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
    description: 'Registers a patch baseline for a patch group.',
    successDescription: 'Success',
  })
  .input(RegisterPatchBaselineForPatchGroupRequestSchema)
  .output(RegisterPatchBaselineForPatchGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
