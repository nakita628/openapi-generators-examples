import { os } from '@orpc/server'
import { ContactTopicsUpdatedEventSchema } from '../components'

export const postContactTopicsUpdated = os
  .route({
    method: 'POST',
    path: '/contact.topics.updated',
    tags: ['Webhook Events'],
    summary: 'Contact topics updated',
    description: "Occurs whenever a contact's topic subscriptions were updated.",
    successStatus: 201,
  })
  .input(ContactTopicsUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
