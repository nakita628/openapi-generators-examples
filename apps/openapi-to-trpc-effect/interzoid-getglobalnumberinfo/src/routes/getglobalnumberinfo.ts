import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getglobalnumberinfoRouter = t.router({
  getGetglobalnumberinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ license: Schema.String, intlnumber: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Country: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          Language2: Schema.optionalKey(Schema.String),
          Language3: Schema.optionalKey(Schema.String),
          Mobile: Schema.optionalKey(Schema.String),
          PrimaryCity: Schema.optionalKey(Schema.String),
          PrimaryLanguage: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          Wealth: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
