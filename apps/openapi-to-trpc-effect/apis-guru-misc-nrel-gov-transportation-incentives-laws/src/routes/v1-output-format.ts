import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v1OutputFormatRouter = t.router({
  getV1OutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals(['json', 'xml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          jurisdiction: Schema.optionalKey(Schema.String),
          technology: Schema.optionalKey(Schema.String),
          incentive_type: Schema.optionalKey(Schema.String),
          regulation_type: Schema.optionalKey(Schema.String),
          user_type: Schema.optionalKey(Schema.String),
          poc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          recent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          law_type: Schema.optionalKey(Schema.String),
          keyword: Schema.optionalKey(Schema.String),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
