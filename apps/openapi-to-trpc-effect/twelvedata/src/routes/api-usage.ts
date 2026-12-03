import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FormatEnumSchema, GetApiUsage200ResponseSchema } from '../components'

const t = initTRPC.create()

export const apiUsageRouter = t.router({
  getApiUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(FormatEnumSchema),
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(';'))),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApiUsage200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
