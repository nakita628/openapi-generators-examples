import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CategoryListOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          type: Schema.optionalKey(Schema.Literals(['tech', 'user', 'regulation', 'incentive'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PocsOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          jurisdiction: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          id: Schema.Number.check(Schema.isInt()),
          poc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
