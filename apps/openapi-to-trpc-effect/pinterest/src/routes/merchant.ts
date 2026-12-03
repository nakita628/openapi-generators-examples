import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MerchantStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantRouter = t.router({
  getMerchantMerchantIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchant_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MerchantStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
