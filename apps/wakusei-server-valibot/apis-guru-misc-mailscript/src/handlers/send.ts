import { os } from '@orpc/server'
import { SendRequestSchema } from '../components'

export const postSend = os
  .route({
    method: 'POST',
    path: '/send',
    tags: ['send'],
    summary: 'Send an email',
    successDescription: 'successful operation',
  })
  .input(SendRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
