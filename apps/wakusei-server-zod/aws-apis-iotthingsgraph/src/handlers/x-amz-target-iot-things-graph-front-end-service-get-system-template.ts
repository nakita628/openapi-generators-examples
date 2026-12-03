import { os } from '@orpc/server'
import { GetSystemTemplateRequestSchema, GetSystemTemplateResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
    description: 'Gets a system.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(GetSystemTemplateRequestSchema)
  .output(GetSystemTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
