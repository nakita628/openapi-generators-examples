import { os } from '@orpc/server'
import {
  PutInvitationConfigurationRequestSchema,
  PutInvitationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessPutInvitationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
    description:
      'Configures the email template for the user enrollment invitation with the specified attributes.',
    successDescription: 'Success',
  })
  .input(PutInvitationConfigurationRequestSchema)
  .output(PutInvitationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
