import { os } from '@orpc/server'
import { JsonSuccessSchema } from '../components'

export const postRemoveClientDevice = os
  .route({
    method: 'POST',
    path: '/remove_client_device',
    tags: ['mobile'],
    summary: 'Remove a registered device',
    description:
      'Mobile devices use this endpoint to remove their device record\nregistered using [`POST /register_client_device`](/api/register-client-device)\nwhen the user logs out.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 470).\n',
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
