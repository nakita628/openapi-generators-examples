import { os } from '@orpc/server'
import { DeleteWorkflowRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteWorkflow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteWorkflow',
    description: 'Deletes the specified workflow.',
    successDescription: 'Success',
  })
  .input(DeleteWorkflowRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
