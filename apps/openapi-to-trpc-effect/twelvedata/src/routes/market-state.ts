import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MarketStateResponseItemSchema } from '../components'

const t = initTRPC.create()

export const marketStateRouter = t.router({
  getMarketState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchange: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MarketStateResponseItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
