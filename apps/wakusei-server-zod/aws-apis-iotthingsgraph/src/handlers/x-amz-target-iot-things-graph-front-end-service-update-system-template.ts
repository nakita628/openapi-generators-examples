import { os } from '@orpc/server'
import {
  UpdateSystemTemplateRequestSchema,
  UpdateSystemTemplateResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
    description:
      "Updates the specified system. You don't need to run this action after updating a workflow. Any deployment that uses the system will see the changes in the system when it is redeployed.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(UpdateSystemTemplateRequestSchema)
  .output(UpdateSystemTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
