import { os } from '@orpc/server'
import { UpdateFlowTemplateRequestSchema, UpdateFlowTemplateResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
    description:
      "Updates the specified workflow. All deployed systems and system instances that use the workflow will see the changes in the flow when it is redeployed. If you don't want this behavior, copy the workflow (creating a new workflow with a different ID), and update the copy. The workflow can contain only entities in the specified namespace. ",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(UpdateFlowTemplateRequestSchema)
  .output(UpdateFlowTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
