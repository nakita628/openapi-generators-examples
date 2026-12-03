import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentReceiptObjectSchema } from '../components'

export const postPaymentReceiptGenerated = os
  .route({
    method: 'POST',
    path: '/payment_receipt_generated',
    summary: 'The PDF of a payment receipt has been generated',
    description: 'The PDF of a payment receipt has been generated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'payment_receipt.generated'",
      object_type: "'payment_receipt'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_receipt: PaymentReceiptObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
