import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CdmaSchema,
  ClientInfoSchema,
  GsmSchema,
  LteSchema,
  PositionLocateSchema,
  TdscdmaSchema,
  WcdmaSchema,
  WlanLocateSchema,
} from '../components'

const t = initTRPC.create()

export const locateRouter = t.router({
  postLocate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confidence: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(50),
            Schema.isLessThanOrEqualTo(99),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(68))),
          fallback: Schema.optionalKey(
            Schema.Array(Schema.Literals(['any', 'area', 'singleWifi'])),
          ),
          desired: Schema.optionalKey(Schema.Array(Schema.Literal('altitude'))),
          required: Schema.optionalKey(Schema.Array(Schema.Literal('altitude'))),
          cdma: Schema.optionalKey(
            Schema.Array(CdmaSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(16))
              .annotate({ description: 'CDMA cells (CDMA2000)' }),
          ),
          client: Schema.optionalKey(ClientInfoSchema),
          gsm: Schema.optionalKey(
            Schema.Array(GsmSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(16))
              .annotate({ description: 'GSM cells (GERAN)' }),
          ),
          lte: Schema.optionalKey(
            Schema.Array(LteSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(16))
              .annotate({ description: 'LTE cells (E-UTRA, 4G)' }),
          ),
          tdscdma: Schema.optionalKey(
            Schema.Array(TdscdmaSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(16))
              .annotate({ description: 'TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)' }),
          ),
          wcdma: Schema.optionalKey(
            Schema.Array(WcdmaSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(16))
              .annotate({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' }),
          ),
          wlan: Schema.optionalKey(
            Schema.Array(WlanLocateSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(256))
              .annotate({
                description:
                  'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location: PositionLocateSchema }).annotate({
          description: 'Object wrapper for the response to a location request.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
