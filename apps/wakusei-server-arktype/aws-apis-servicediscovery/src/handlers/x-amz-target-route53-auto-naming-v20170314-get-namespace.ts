import { os } from '@orpc/server'
import { GetNamespaceRequestSchema, GetNamespaceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314GetNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace',
    description: 'Gets information about a namespace.',
    successDescription: 'Success',
  })
  .input(GetNamespaceRequestSchema)
  .output(GetNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
