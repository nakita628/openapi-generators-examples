import { os } from '@orpc/server'
import {
  DeleteSystemTemplateRequestSchema,
  DeleteSystemTemplateResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
    description:
      "Deletes a system. New deployments can't contain the system after its deletion. Existing deployments that contain the system will continue to work because they use a snapshot of the system that is taken when it is deployed.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DeleteSystemTemplateRequestSchema)
  .output(DeleteSystemTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
