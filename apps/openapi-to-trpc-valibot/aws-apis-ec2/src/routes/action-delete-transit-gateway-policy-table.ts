import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPolicyTableRouter = t.router({
  getActionDeleteTransitGatewayPolicyTable: t.procedure
    .input(
      v.object({
        TransitGatewayPolicyTableId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGatewayPolicyTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPolicyTable: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTransitGatewayPolicyTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
