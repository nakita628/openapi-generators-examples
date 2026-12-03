import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionMoveByoipCidrToIpamRouter = t.router({
  getActionMoveByoipCidrToIpam: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Cidr: v.string(),
        IpamPoolId: v.string(),
        IpamPoolOwner: v.string(),
        Action: v.literal('MoveByoipCidrToIpam'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMoveByoipCidrToIpam: t.procedure
    .input(v.object({ Action: v.literal('MoveByoipCidrToIpam'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
