import { os } from '@orpc/server'
import { DeleteFlowTemplateRequestSchema, DeleteFlowTemplateResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
    description:
      'Deletes a workflow. Any new system or deployment that contains this workflow will fail to update or deploy. Existing deployments that contain the workflow will continue to run (since they use a snapshot of the workflow taken at the time of deployment).',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DeleteFlowTemplateRequestSchema)
  .output(DeleteFlowTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
