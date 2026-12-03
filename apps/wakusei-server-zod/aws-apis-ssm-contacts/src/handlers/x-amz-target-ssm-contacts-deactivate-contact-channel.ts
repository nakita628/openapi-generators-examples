import { os } from '@orpc/server'
import {
  DeactivateContactChannelRequestSchema,
  DeactivateContactChannelResultSchema,
} from '../components'

export const postXAmzTargetSSMContactsDeactivateContactChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.DeactivateContactChannel',
    description:
      'To no longer receive Incident Manager engagements to a contact channel, you can deactivate the channel.',
    successDescription: 'Success',
  })
  .input(DeactivateContactChannelRequestSchema)
  .output(DeactivateContactChannelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
