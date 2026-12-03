import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouter = t.router({
  getActionDeleteTransitGateway: t.procedure
    .input(
      v.object({
        TransitGatewayId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGateway: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteTransitGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
