import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const rateTableRouter = t.router({
  getRateTable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ country_code: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(RateTableResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
