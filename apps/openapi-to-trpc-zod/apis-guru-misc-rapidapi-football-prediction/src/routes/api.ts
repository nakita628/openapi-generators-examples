import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2ListFederations: t.procedure
    .output(z.object({ data: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ListMarkets: t.procedure
    .output(
      z.object({
        data: z
          .object({
            all: z.array(z.string()).exactOptional(),
            allowed_for_your_subscription: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PerformanceStats: t.procedure
    .output(
      z.object({
        data: z
          .object({
            accuracy: z
              .object({
                last_14_days: z.number().exactOptional(),
                last_30_days: z.number().exactOptional(),
                last_7_days: z.number().exactOptional(),
                yesterday: z.number().exactOptional(),
              })
              .exactOptional(),
            details: z
              .object({
                last_14_days: z
                  .object({
                    lost: z.int().exactOptional(),
                    pending: z.int().exactOptional(),
                    postponed: z.int().exactOptional(),
                    total: z.int().exactOptional(),
                    won: z.int().exactOptional(),
                  })
                  .exactOptional(),
                last_30_days: z
                  .object({
                    lost: z.int().exactOptional(),
                    pending: z.int().exactOptional(),
                    postponed: z.int().exactOptional(),
                    total: z.int().exactOptional(),
                    won: z.int().exactOptional(),
                  })
                  .exactOptional(),
                last_7_days: z
                  .object({
                    lost: z.int().exactOptional(),
                    pending: z.int().exactOptional(),
                    postponed: z.int().exactOptional(),
                    total: z.int().exactOptional(),
                    won: z.int().exactOptional(),
                  })
                  .exactOptional(),
                yesterday: z
                  .object({
                    lost: z.int().exactOptional(),
                    pending: z.int().exactOptional(),
                    postponed: z.int().exactOptional(),
                    total: z.int().exactOptional(),
                    won: z.int().exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            market: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Predictions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PredictionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.array(z.object({})).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
