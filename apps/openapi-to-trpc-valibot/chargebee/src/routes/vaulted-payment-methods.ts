import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VaultedPaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const vaultedPaymentMethodsRouter = t.router({
  getVaultedPaymentMethodsVaultedPaymentMethodId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
