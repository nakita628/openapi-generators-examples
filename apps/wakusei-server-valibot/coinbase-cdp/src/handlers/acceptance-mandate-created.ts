import { os } from '@orpc/server'
import { AcceptanceMandateCreatedEventSchema } from '../components'

export const postAcceptanceMandateCreated = os
  .route({
    method: 'POST',
    path: '/acceptanceMandateCreated',
    tags: ['Mandates'],
    summary: 'Mandate created',
    description:
      'Triggered when a mandate is created and enters `created` status. It is not yet usable; the customer must complete approval before it can be debited.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceMandateCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
