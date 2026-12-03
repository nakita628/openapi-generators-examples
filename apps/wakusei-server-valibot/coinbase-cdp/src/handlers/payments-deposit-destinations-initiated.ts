import { os } from '@orpc/server'
import { PaymentsDepositDestinationsInitiatedEventSchema } from '../components'

export const postPaymentsDepositDestinationsInitiated = os
  .route({
    method: 'POST',
    path: '/paymentsDepositDestinationsInitiated',
    tags: ['Deposit Destinations'],
    summary: 'Deposit destination initiated',
    description:
      'Emitted when a user requests a deposit destination and CDP initiates its creation with the crypto network or banking partner. The destination is not ready to receive funds until it is activated.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsDepositDestinationsInitiatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
