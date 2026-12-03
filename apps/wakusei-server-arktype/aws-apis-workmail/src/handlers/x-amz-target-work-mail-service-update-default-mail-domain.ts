import { os } from '@orpc/server'
import {
  UpdateDefaultMailDomainRequestSchema,
  UpdateDefaultMailDomainResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceUpdateDefaultMailDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
    description:
      'Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain.',
    successDescription: 'Success',
  })
  .input(UpdateDefaultMailDomainRequestSchema)
  .output(UpdateDefaultMailDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
