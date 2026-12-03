import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableVgwRoutePropagationRouter = t.router({
  getActionDisableVgwRoutePropagation: t.procedure
    .input(
      v.object({
        GatewayId: v.string(),
        RouteTableId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisableVgwRoutePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVgwRoutePropagation: t.procedure
    .input(
      v.object({
        Action: v.literal('DisableVgwRoutePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
