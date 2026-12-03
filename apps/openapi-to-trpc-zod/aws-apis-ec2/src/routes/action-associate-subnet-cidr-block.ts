import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateSubnetCidrBlockRouter = t.router({
  getActionAssociateSubnetCidrBlock: t.procedure
    .input(
      z.object({
        Ipv6CidrBlock: z.string(),
        SubnetId: z.string(),
        Action: z.literal('AssociateSubnetCidrBlock'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateSubnetCidrBlock: t.procedure
    .input(
      z.object({ Action: z.literal('AssociateSubnetCidrBlock'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
