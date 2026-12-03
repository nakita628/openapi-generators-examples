import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserPaymentServiceProviderReadSchema } from '../components'

const t = initTRPC.create()

export const userPaymentServiceProviderRouter = t.router({
  getUserPaymentServiceProviderItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(UserPaymentServiceProviderReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
