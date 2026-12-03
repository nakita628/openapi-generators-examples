import { os } from '@orpc/server'
import { ContactUpdatedEventSchema } from '../components'

export const postContactUpdated = os
  .route({
    method: 'POST',
    path: '/contact.updated',
    tags: ['Webhook Events'],
    summary: 'Contact updated',
    description: 'Occurs whenever a contact was successfully updated.',
    successStatus: 201,
  })
  .input(ContactUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
