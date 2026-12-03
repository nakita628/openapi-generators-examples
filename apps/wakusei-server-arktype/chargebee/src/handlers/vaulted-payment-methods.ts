import { os } from '@orpc/server'
import { type } from 'arktype'
import { VaultedPaymentMethodSchema } from '../components'

export const getVaultedPaymentMethodsVaultedPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/vaulted_payment_methods/{vaulted-payment-method-id}',
    tags: ['vaulted_payment_methods'],
    summary: 'Retrieve vaulted payment method',
  })
  .input(type({ 'vaulted-payment-method-id': type('string') }))
  .output(
    type({
      vaulted_payment_method: VaultedPaymentMethodSchema.describe(
        'Resource object representing vaulted_payment_method',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
