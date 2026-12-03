import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentProviderErrorObjectSchema } from '../components'

export const postPaymentProviderError = os
  .route({
    method: 'POST',
    path: '/payment_provider_error',
    summary: 'An error was raised by a payment provider',
    description: 'An error was raised by a payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('payment_provider.error'),
      object_type: z.literal('payment_provider_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_provider_error: PaymentProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
