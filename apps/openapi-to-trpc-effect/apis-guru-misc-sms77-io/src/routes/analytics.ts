import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          subaccounts: Schema.optionalKey(Schema.String),
          group_by: Schema.optionalKey(Schema.Literals(['date', 'label', 'subaccount', 'country'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          direct: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          economy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hlr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          inbound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mnp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usage_eur: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          voice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
