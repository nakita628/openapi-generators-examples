import { os } from '@orpc/server'
import { UpdateHttpNamespaceRequestSchema, UpdateHttpNamespaceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
    description: 'Updates an HTTP namespace.',
    successDescription: 'Success',
  })
  .input(UpdateHttpNamespaceRequestSchema)
  .output(UpdateHttpNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
