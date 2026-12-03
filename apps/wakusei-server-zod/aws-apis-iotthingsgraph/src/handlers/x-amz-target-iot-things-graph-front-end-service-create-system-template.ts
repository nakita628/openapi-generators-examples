import { os } from '@orpc/server'
import {
  CreateSystemTemplateRequestSchema,
  CreateSystemTemplateResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
    description:
      "Creates a system. The system is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(CreateSystemTemplateRequestSchema)
  .output(CreateSystemTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
