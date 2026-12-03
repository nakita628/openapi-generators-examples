import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableVgwRoutePropagationRouter = t.router({
  getActionEnableVgwRoutePropagation: t.procedure
    .input(
      v.object({
        GatewayId: v.string(),
        RouteTableId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('EnableVgwRoutePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVgwRoutePropagation: t.procedure
    .input(
      v.object({
        Action: v.literal('EnableVgwRoutePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
