import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Componentsh0Schema, Tariffh0Schema } from '../components'

const t = initTRPC.create()

export const tariffRouter = t.router({
  getTariffComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zipcode: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          kwha: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          milliseconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wh: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Componentsh0Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTariffSlph0: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zipcode: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Tariffh0Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
