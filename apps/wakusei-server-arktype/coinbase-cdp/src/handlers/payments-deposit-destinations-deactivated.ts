import { os } from '@orpc/server'
import { PaymentsDepositDestinationsDeactivatedEventSchema } from '../components'

export const postPaymentsDepositDestinationsDeactivated = os
  .route({
    method: 'POST',
    path: '/paymentsDepositDestinationsDeactivated',
    tags: ['Deposit Destinations'],
    summary: 'Deposit destination deactivated',
    description:
      'Emitted when a deposit destination is no longer viable for use. Do not send funds to it after this event.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsDepositDestinationsDeactivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
