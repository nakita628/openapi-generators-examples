import { os } from '@orpc/server'
import { CreatePhoneSwitchRequestSchema, PhoneSwitchSchema } from '../components'

export const postPhoneCallRedirects = os
  .route({
    method: 'POST',
    path: '/phone_call_redirects',
    tags: ['Switch'],
    summary: 'Create a phone Switch',
    description:
      "You can use the API to deflect phone calls to the Intercom Messenger.\nCalling this endpoint will send an SMS with a link to the Messenger to the phone number specified.\n\nIf custom attributes are specified, they will be added to the user or lead's custom data attributes.\n",
    successDescription: 'successful',
  })
  .input(CreatePhoneSwitchRequestSchema)
  .output(PhoneSwitchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
