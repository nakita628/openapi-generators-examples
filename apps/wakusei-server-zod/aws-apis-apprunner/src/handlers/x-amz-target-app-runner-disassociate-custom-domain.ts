import { os } from '@orpc/server'
import {
  DisassociateCustomDomainRequestSchema,
  DisassociateCustomDomainResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDisassociateCustomDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DisassociateCustomDomain',
    description:
      '<p>Disassociate a custom domain name from an App Runner service.</p> <p>Certificates tracking domain validity are associated with a custom domain and are stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide">AWS Certificate Manager (ACM)</a>. These certificates aren\'t deleted as part of this action. App Runner delays certificate deletion for 30 days after a domain is disassociated from your service.</p>',
    successDescription: 'Success',
  })
  .input(DisassociateCustomDomainRequestSchema)
  .output(DisassociateCustomDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
