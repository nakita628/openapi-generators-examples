import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SelectedAreasSchema } from '../components'

const t = initTRPC.create()

export const selectedMultipleRouter = t.router({
  getSelectedMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selectors: Schema.optionalKey(Schema.Array(Schema.String)),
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
    .output(Schema.toStandardSchemaV1(SelectedAreasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
