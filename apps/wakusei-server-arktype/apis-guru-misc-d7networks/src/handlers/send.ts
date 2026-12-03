import { os } from '@orpc/server'
import { SendSMSRequestSchema } from '../components'

export const postSend = os
  .route({
    method: 'POST',
    path: '/send',
    summary: 'SendSMS',
    description: 'Send SMS  to recipients using D7 SMS Gateway',
  })
  .input(SendSMSRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
