import { os } from '@orpc/server'
import { ContactDeletedEventSchema } from '../components'

export const postContactDeleted = os
  .route({
    method: 'POST',
    path: '/contact.deleted',
    tags: ['Webhook Events'],
    summary: 'Contact deleted',
    description: 'Occurs whenever a contact was successfully deleted.',
    successStatus: 201,
  })
  .input(ContactDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
