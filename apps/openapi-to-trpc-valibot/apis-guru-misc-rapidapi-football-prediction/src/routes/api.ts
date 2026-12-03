import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2ListFederations: t.procedure
    .output(v.partial(v.object({ data: v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ListMarkets: t.procedure
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              all: v.array(v.string()),
              allowed_for_your_subscription: v.array(v.string()),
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
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              accuracy: v.partial(
                v.object({
                  last_14_days: v.number(),
                  last_30_days: v.number(),
                  last_7_days: v.number(),
                  yesterday: v.number(),
                }),
              ),
              details: v.partial(
                v.object({
                  last_14_days: v.partial(
                    v.object({
                      lost: v.pipe(v.number(), v.integer()),
                      pending: v.pipe(v.number(), v.integer()),
                      postponed: v.pipe(v.number(), v.integer()),
                      total: v.pipe(v.number(), v.integer()),
                      won: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  last_30_days: v.partial(
                    v.object({
                      lost: v.pipe(v.number(), v.integer()),
                      pending: v.pipe(v.number(), v.integer()),
                      postponed: v.pipe(v.number(), v.integer()),
                      total: v.pipe(v.number(), v.integer()),
                      won: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  last_7_days: v.partial(
                    v.object({
                      lost: v.pipe(v.number(), v.integer()),
                      pending: v.pipe(v.number(), v.integer()),
                      postponed: v.pipe(v.number(), v.integer()),
                      total: v.pipe(v.number(), v.integer()),
                      won: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  yesterday: v.partial(
                    v.object({
                      lost: v.pipe(v.number(), v.integer()),
                      pending: v.pipe(v.number(), v.integer()),
                      postponed: v.pipe(v.number(), v.integer()),
                      total: v.pipe(v.number(), v.integer()),
                      won: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                }),
              ),
              market: v.string(),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.array(v.object({})) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
