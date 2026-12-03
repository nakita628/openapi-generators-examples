import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const selectedRouter = t.router({
  getSelected: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selector: Schema.optionalKey(Schema.String),
          url: Schema.String,
          headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(30000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          js: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          js_timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2000))),
          proxy: Schema.Literals(['datacenter', 'residential']).pipe(
            Schema.withDecodingDefault(Effect.succeed('datacenter')),
          ),
          country: Schema.Literals([
            'us',
            'gb',
            'de',
            'it',
            'fr',
            'ca',
            'es',
            'ru',
            'jp',
            'kr',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('us'))),
          device: Schema.Literals(['desktop', 'mobile', 'tablet']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desktop')),
          ),
          error_on_404: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_on_redirect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
