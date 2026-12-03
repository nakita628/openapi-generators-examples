import { os } from '@orpc/server'
import { AcceptanceRequestedSchema } from '../components'

export const postAcceptanceRequested = os
  .route({
    method: 'POST',
    path: '/acceptance-requested',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
    summary: 'Acceptance requested',
    description:
      'This webhook will be invoked whenever acceptance has been requested for the order.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(AcceptanceRequestedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
