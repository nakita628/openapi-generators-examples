import { os } from '@orpc/server'
import { ResendOperationAuthorizationRequestSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
    description: ' Resend the form of authorization email for this operation. ',
    successDescription: 'Success',
  })
  .input(ResendOperationAuthorizationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
