import { os } from '@orpc/server'
import {
  UpdatePrivateDnsNamespaceRequestSchema,
  UpdatePrivateDnsNamespaceResponseSchema,
} from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
    description: 'Updates a private DNS namespace.',
    successDescription: 'Success',
  })
  .input(UpdatePrivateDnsNamespaceRequestSchema)
  .output(UpdatePrivateDnsNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
