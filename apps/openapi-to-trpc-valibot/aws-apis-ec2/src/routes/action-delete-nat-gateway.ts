import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNatGatewayRouter = t.router({
  getActionDeleteNatGateway: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        NatGatewayId: v.string(),
        Action: v.literal('DeleteNatGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNatGateway: t.procedure
    .input(v.object({ Action: v.literal('DeleteNatGateway'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
