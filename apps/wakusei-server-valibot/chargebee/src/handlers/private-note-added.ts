import { os } from '@orpc/server'
import { PrivateNoteAddedEventSchema } from '../components'

export const postPrivateNoteAdded = os
  .route({
    method: 'POST',
    path: '/private_note_added',
    summary: 'Triggered when a private note is added in Billing Desk.',
    description:
      'Triggered when a private note is added in Billing Desk.\nThe event content includes `private_note`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PrivateNoteAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
