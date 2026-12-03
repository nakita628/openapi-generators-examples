import { os } from '@orpc/server'
import {
  DeprecateSystemTemplateRequestSchema,
  DeprecateSystemTemplateResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    description: 'Deprecates the specified system.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DeprecateSystemTemplateRequestSchema)
  .output(DeprecateSystemTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
