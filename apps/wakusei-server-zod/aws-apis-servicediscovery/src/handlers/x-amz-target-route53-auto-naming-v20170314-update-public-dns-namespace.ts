import { os } from '@orpc/server'
import {
  UpdatePublicDnsNamespaceRequestSchema,
  UpdatePublicDnsNamespaceResponseSchema,
} from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
    description: 'Updates a public DNS namespace.',
    successDescription: 'Success',
  })
  .input(UpdatePublicDnsNamespaceRequestSchema)
  .output(UpdatePublicDnsNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
