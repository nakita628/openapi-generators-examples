import { os } from '@orpc/server'
import { DeleteNamespaceRequestSchema, DeleteNamespaceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314DeleteNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
    description:
      'Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails.',
    successDescription: 'Success',
  })
  .input(DeleteNamespaceRequestSchema)
  .output(DeleteNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
