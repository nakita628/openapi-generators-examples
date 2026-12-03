import { os } from '@orpc/server'
import { CreateWorkflowRequestSchema, CreateWorkflowResponseSchema } from '../components'

export const postXAmzTargetTransferServiceCreateWorkflow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.CreateWorkflow',
    description:
      ' Allows you to create a workflow with specified steps and step details the workflow invokes after file transfer completes. After creating a workflow, you can associate the workflow created with any transfer servers by specifying the <code>workflow-details</code> field in <code>CreateServer</code> and <code>UpdateServer</code> operations. ',
    successDescription: 'Success',
  })
  .input(CreateWorkflowRequestSchema)
  .output(CreateWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
