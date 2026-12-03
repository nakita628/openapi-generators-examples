import { os } from '@orpc/server'
import { SendActivationCodeRequestSchema, SendActivationCodeResultSchema } from '../components'

export const postXAmzTargetSSMContactsSendActivationCode = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.SendActivationCode',
    description:
      "Sends an activation code to a contact channel. The contact can use this code to activate the contact channel in the console or with the <code>ActivateChannel</code> operation. Incident Manager can't engage a contact channel until it has been activated.",
    successDescription: 'Success',
  })
  .input(SendActivationCodeRequestSchema)
  .output(SendActivationCodeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
