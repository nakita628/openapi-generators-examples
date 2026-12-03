import { os } from '@orpc/server'
import { PaymentsTransfersTravelRuleIncompleteEventSchema } from '../components'

export const postPaymentsTransfersTravelRuleIncomplete = os
  .route({
    method: 'POST',
    path: '/paymentsTransfersTravelRuleIncomplete',
    tags: ['Transfers'],
    summary: 'Payments transfers travel rule incomplete',
    description:
      'Triggered when the `payments.transfers.travel_rule_incomplete` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsTransfersTravelRuleIncompleteEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
