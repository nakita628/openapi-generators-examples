import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2ListFederations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ListMarkets: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              all: Schema.optionalKey(Schema.Array(Schema.String)),
              allowed_for_your_subscription: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PerformanceStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              accuracy: Schema.optionalKey(
                Schema.Struct({
                  last_14_days: Schema.optionalKey(Schema.Number),
                  last_30_days: Schema.optionalKey(Schema.Number),
                  last_7_days: Schema.optionalKey(Schema.Number),
                  yesterday: Schema.optionalKey(Schema.Number),
                }),
              ),
              details: Schema.optionalKey(
                Schema.Struct({
                  last_14_days: Schema.optionalKey(
                    Schema.Struct({
                      lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  last_30_days: Schema.optionalKey(
                    Schema.Struct({
                      lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  last_7_days: Schema.optionalKey(
                    Schema.Struct({
                      lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  yesterday: Schema.optionalKey(
                    Schema.Struct({
                      lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                }),
              ),
              market: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Predictions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PredictionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
