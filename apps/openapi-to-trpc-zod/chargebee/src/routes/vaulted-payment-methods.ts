import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VaultedPaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const vaultedPaymentMethodsRouter = t.router({
  getVaultedPaymentMethodsVaultedPaymentMethodId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
