import { os } from '@orpc/server'
import { CreateFlowTemplateRequestSchema, CreateFlowTemplateResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
    description:
      "Creates a workflow template. Workflows can be created only in the user's namespace. (The public namespace contains only entities.) The workflow can contain only entities in the specified namespace. The workflow is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(CreateFlowTemplateRequestSchema)
  .output(CreateFlowTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
