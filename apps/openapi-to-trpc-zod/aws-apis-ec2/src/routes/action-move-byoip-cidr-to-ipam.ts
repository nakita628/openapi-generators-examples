import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionMoveByoipCidrToIpamRouter = t.router({
  getActionMoveByoipCidrToIpam: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Cidr: z.string(),
        IpamPoolId: z.string(),
        IpamPoolOwner: z.string(),
        Action: z.literal('MoveByoipCidrToIpam'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMoveByoipCidrToIpam: t.procedure
    .input(z.object({ Action: z.literal('MoveByoipCidrToIpam'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
