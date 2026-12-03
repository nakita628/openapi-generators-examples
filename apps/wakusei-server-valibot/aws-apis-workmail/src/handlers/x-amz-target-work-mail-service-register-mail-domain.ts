import { os } from '@orpc/server'
import { RegisterMailDomainRequestSchema, RegisterMailDomainResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceRegisterMailDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.RegisterMailDomain',
    description:
      "Registers a new domain in WorkMail and SES, and configures it for use by WorkMail. Emails received by SES for this domain are routed to the specified WorkMail organization, and WorkMail has permanent permission to use the specified domain for sending your users' emails.",
    successDescription: 'Success',
  })
  .input(RegisterMailDomainRequestSchema)
  .output(RegisterMailDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
