import { os } from '@orpc/server'
import {
  AssociateCustomDomainRequestSchema,
  AssociateCustomDomainResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerAssociateCustomDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.AssociateCustomDomain',
    description:
      '<p>Associate your own domain name with the App Runner subdomain URL of your App Runner service.</p> <p>After you call <code>AssociateCustomDomain</code> and receive a successful response, use the information in the <a>CustomDomain</a> record that\'s returned to add CNAME records to your Domain Name System (DNS). For each mapped domain name, add a mapping to the target App Runner subdomain and one or more certificate validation records. App Runner then performs DNS validation to verify that you own or control the domain name that you associated. App Runner tracks domain validity in a certificate stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide">AWS Certificate Manager (ACM)</a>.</p>',
    successDescription: 'Success',
  })
  .input(AssociateCustomDomainRequestSchema)
  .output(AssociateCustomDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
