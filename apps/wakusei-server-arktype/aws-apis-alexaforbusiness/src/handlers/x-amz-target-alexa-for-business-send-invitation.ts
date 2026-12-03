import { os } from '@orpc/server'
import { SendInvitationRequestSchema, SendInvitationResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSendInvitation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SendInvitation',
    description:
      'Sends an enrollment invitation email with a URL to a user. The URL is valid for 30 days or until you call this operation again, whichever comes first. ',
    successDescription: 'Success',
  })
  .input(SendInvitationRequestSchema)
  .output(SendInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
