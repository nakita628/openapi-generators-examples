import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BetSlipResponseSchema, LegSchema } from '../components'

const t = initTRPC.create()

export const betslipsRouter = t.router({
  postBetslips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expanded: Schema.optionalKey(Schema.String),
          legs: Schema.optionalKey(Schema.Array(LegSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetSlipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
