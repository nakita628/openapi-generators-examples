import { os } from '@orpc/server'
import {
  GetInvitationConfigurationRequestSchema,
  GetInvitationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessGetInvitationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
    description:
      'Retrieves the configured values for the user enrollment invitation email template.',
    successDescription: 'Success',
  })
  .input(GetInvitationConfigurationRequestSchema)
  .output(GetInvitationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
