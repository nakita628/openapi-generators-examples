import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const convertcurrencyRouter = t.router({
  getConvertcurrency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.String,
          from: Schema.String,
          to: Schema.String,
          amount: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Converted: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          Currency: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
