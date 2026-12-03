import { os } from '@orpc/server'
import { GetPatchBaselineRequestSchema, GetPatchBaselineResultSchema } from '../components'

export const postXAmzTargetAmazonSSMGetPatchBaseline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetPatchBaseline',
    description: 'Retrieves information about a patch baseline.',
    successDescription: 'Success',
  })
  .input(GetPatchBaselineRequestSchema)
  .output(GetPatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
