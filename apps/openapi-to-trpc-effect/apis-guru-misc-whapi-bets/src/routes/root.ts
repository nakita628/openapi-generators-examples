import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CashInResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  putBetIdCashin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          betId: Schema.String,
          cashInValue: Schema.Number,
          cashinBetDelayId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashInResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
