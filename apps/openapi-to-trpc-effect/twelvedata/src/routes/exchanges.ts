import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FormatEnumSchema, GetExchanges200ResponseSchema, TypeEnumSchema } from '../components'

const t = initTRPC.create()

export const exchangesRouter = t.router({
  getExchanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(TypeEnumSchema),
          name: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(FormatEnumSchema),
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(';'))),
          show_plan: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExchanges200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
