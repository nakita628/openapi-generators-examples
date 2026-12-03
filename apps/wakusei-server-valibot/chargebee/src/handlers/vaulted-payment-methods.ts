import { os } from '@orpc/server'
import * as v from 'valibot'
import { VaultedPaymentMethodSchema } from '../components'

export const getVaultedPaymentMethodsVaultedPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/vaulted_payment_methods/{vaulted-payment-method-id}',
    tags: ['vaulted_payment_methods'],
    summary: 'Retrieve vaulted payment method',
  })
  .input(v.object({ 'vaulted-payment-method-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        vaulted_payment_method: v.pipe(
          VaultedPaymentMethodSchema,
          v.description('Resource object representing vaulted_payment_method'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
