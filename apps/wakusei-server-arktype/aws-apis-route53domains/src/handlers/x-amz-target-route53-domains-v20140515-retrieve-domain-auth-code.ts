import { os } from '@orpc/server'
import {
  RetrieveDomainAuthCodeRequestSchema,
  RetrieveDomainAuthCodeResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCode = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
    description:
      'This operation returns the authorization code for the domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
    successDescription: 'Success',
  })
  .input(RetrieveDomainAuthCodeRequestSchema)
  .output(RetrieveDomainAuthCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
