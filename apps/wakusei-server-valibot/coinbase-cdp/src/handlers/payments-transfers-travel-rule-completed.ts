import { os } from '@orpc/server'
import { PaymentsTransfersTravelRuleCompletedEventSchema } from '../components'

export const postPaymentsTransfersTravelRuleCompleted = os
  .route({
    method: 'POST',
    path: '/paymentsTransfersTravelRuleCompleted',
    tags: ['Transfers'],
    summary: 'Payments transfers travel rule completed',
    description:
      'Triggered when the `payments.transfers.travel_rule_completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsTransfersTravelRuleCompletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
