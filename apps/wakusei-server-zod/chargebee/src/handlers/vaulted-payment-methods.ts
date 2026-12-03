import { os } from '@orpc/server'
import * as z from 'zod'
import { VaultedPaymentMethodSchema } from '../components'

export const getVaultedPaymentMethodsVaultedPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/vaulted_payment_methods/{vaulted-payment-method-id}',
    tags: ['vaulted_payment_methods'],
    summary: 'Retrieve vaulted payment method',
  })
  .input(z.object({ 'vaulted-payment-method-id': z.string() }))
  .output(
    z
      .object({
        vaulted_payment_method: VaultedPaymentMethodSchema.meta({
          description: 'Resource object representing vaulted_payment_method',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
