import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VaultedPaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const vaultedPaymentMethodsRouter = t.router({
  getVaultedPaymentMethodsVaultedPaymentMethodId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'vaulted-payment-method-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaulted_payment_method: VaultedPaymentMethodSchema.annotate({
            description: 'Resource object representing vaulted_payment_method',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
