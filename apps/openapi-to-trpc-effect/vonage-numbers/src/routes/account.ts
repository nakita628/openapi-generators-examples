import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CountrySchema, InboundNumbersSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application_id: Schema.optionalKey(Schema.String),
          has_application: Schema.optionalKey(Schema.Boolean),
          country: Schema.optionalKey(CountrySchema),
          pattern: Schema.optionalKey(Schema.String),
          search_pattern: Schema.Literals([0, 1, 2]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          index: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboundNumbersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
