import { os } from '@orpc/server'
import { DeletePatchBaselineRequestSchema, DeletePatchBaselineResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeletePatchBaseline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
    description: 'Deletes a patch baseline.',
    successDescription: 'Success',
  })
  .input(DeletePatchBaselineRequestSchema)
  .output(DeletePatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
