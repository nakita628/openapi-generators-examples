import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CurrencySchema, ExchangeRateResponseSchema } from '../components'

const t = initTRPC.create()

export const rateRouter = t.router({
  getRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: CurrencySchema,
          amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          to: CurrencySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExchangeRateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
