import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableVgwRoutePropagationRouter = t.router({
  getActionDisableVgwRoutePropagation: t.procedure
    .input(
      z.object({
        GatewayId: z.string(),
        RouteTableId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisableVgwRoutePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVgwRoutePropagation: t.procedure
    .input(
      z.object({
        Action: z.literal('DisableVgwRoutePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
