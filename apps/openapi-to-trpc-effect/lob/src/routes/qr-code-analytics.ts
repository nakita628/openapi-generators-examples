import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DateFilterSchema } from '../components'

const t = initTRPC.create()

export const qrCodeAnalyticsRouter = t.router({
  getQrCodeAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          date_created: Schema.optionalKey(DateFilterSchema),
          scanned: Schema.optionalKey(Schema.Boolean),
          resource_ids: Schema.Array(Schema.Unknown)
            .check(Schema.isMaxLength(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
