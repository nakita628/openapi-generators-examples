import { os } from '@orpc/server'
import { PaymentsDepositDestinationsActivatedEventSchema } from '../components'

export const postPaymentsDepositDestinationsActivated = os
  .route({
    method: 'POST',
    path: '/paymentsDepositDestinationsActivated',
    tags: ['Deposit Destinations'],
    summary: 'Deposit destination activated',
    description:
      'Emitted when the deposit destination is active and ready to use. Funds can be sent to this destination after this event.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsDepositDestinationsActivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
