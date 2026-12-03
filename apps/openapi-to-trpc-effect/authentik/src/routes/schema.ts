import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormatEnumSchema, LangEnumSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(FormatEnumSchema),
          lang: Schema.optionalKey(LangEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
