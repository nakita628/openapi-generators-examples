import { os } from '@orpc/server'
import {
  ActivateContactChannelRequestSchema,
  ActivateContactChannelResultSchema,
} from '../components'

export const postXAmzTargetSSMContactsActivateContactChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ActivateContactChannel',
    description:
      "Activates a contact's contact channel. Incident Manager can't engage a contact until the contact channel has been activated.",
    successDescription: 'Success',
  })
  .input(ActivateContactChannelRequestSchema)
  .output(ActivateContactChannelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
