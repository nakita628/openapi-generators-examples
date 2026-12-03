import { oc } from '@orpc/contract'
import { BulkSMSRequestSchema, SendSMSRequestSchema } from './components'

export const contract = {
  getBalance: oc.route({
    method: 'GET',
    path: '/balance',
    summary: 'Balance',
    description: 'Check account balance',
  }),
  postSend: oc
    .route({
      method: 'POST',
      path: '/send',
      summary: 'SendSMS',
      description: 'Send SMS  to recipients using D7 SMS Gateway',
    })
    .input(SendSMSRequestSchema),
  postSendbatch: oc
    .route({
      method: 'POST',
      path: '/sendbatch',
      summary: 'Bulk SMS',
      description: 'Send Bulk SMS  to multiple recipients using D7 SMS Gateway',
    })
    .input(BulkSMSRequestSchema),
}
