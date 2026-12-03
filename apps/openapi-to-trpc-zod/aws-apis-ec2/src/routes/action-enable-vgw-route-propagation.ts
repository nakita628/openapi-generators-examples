import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableVgwRoutePropagationRouter = t.router({
  getActionEnableVgwRoutePropagation: t.procedure
    .input(
      z.object({
        GatewayId: z.string(),
        RouteTableId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('EnableVgwRoutePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVgwRoutePropagation: t.procedure
    .input(
      z.object({
        Action: z.literal('EnableVgwRoutePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
