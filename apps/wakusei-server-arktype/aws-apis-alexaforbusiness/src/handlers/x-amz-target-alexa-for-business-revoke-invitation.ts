import { os } from '@orpc/server'
import { RevokeInvitationRequestSchema, RevokeInvitationResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessRevokeInvitation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
    description: 'Revokes an invitation and invalidates the enrollment URL.',
    successDescription: 'Success',
  })
  .input(RevokeInvitationRequestSchema)
  .output(RevokeInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
