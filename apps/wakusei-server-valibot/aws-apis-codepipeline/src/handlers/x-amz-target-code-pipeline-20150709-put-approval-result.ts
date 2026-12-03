import { os } from '@orpc/server'
import { PutApprovalResultInputSchema, PutApprovalResultOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PutApprovalResult = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
    description:
      'Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected.',
    successDescription: 'Success',
  })
  .input(PutApprovalResultInputSchema)
  .output(PutApprovalResultOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
