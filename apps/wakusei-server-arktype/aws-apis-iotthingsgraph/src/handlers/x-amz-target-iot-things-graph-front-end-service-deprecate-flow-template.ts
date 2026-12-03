import { os } from '@orpc/server'
import {
  DeprecateFlowTemplateRequestSchema,
  DeprecateFlowTemplateResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
    description:
      "Deprecates the specified workflow. This action marks the workflow for deletion. Deprecated flows can't be deployed, but existing deployments will continue to run.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DeprecateFlowTemplateRequestSchema)
  .output(DeprecateFlowTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
