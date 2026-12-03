import { os } from '@orpc/server'
import { BulkSMSRequestSchema } from '../components'

export const postSendbatch = os
  .route({
    method: 'POST',
    path: '/sendbatch',
    summary: 'Bulk SMS',
    description: 'Send Bulk SMS  to multiple recipients using D7 SMS Gateway',
  })
  .input(BulkSMSRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
