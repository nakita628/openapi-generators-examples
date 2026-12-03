import { os } from '@orpc/server'
import { SupportRequestInputSchema } from '../components'

export const postSupportRequests = os
  .route({
    method: 'POST',
    path: '/support-requests',
    tags: ['SupportRequest'],
    summary: 'Create a support ticket',
    description: 'Support Ticket.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(SupportRequestInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
