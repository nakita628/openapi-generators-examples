import { os } from '@orpc/server'
import { ContactCreatedEventSchema } from '../components'

export const postContactCreated = os
  .route({
    method: 'POST',
    path: '/contact.created',
    tags: ['Webhook Events'],
    summary: 'Contact created',
    description:
      'Occurs whenever a contact was successfully created. Note: when importing multiple contacts via CSV, this event is not triggered.',
    successStatus: 201,
  })
  .input(ContactCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
