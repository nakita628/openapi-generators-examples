import { os } from '@orpc/server'
import { GetMailDomainRequestSchema, GetMailDomainResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceGetMailDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetMailDomain',
    description:
      'Gets details for a mail domain, including domain records required to configure your domain with recommended security.',
    successDescription: 'Success',
  })
  .input(GetMailDomainRequestSchema)
  .output(GetMailDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
