import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateSubnetCidrBlockRouter = t.router({
  getActionAssociateSubnetCidrBlock: t.procedure
    .input(
      v.object({
        Ipv6CidrBlock: v.string(),
        SubnetId: v.string(),
        Action: v.literal('AssociateSubnetCidrBlock'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateSubnetCidrBlock: t.procedure
    .input(
      v.object({ Action: v.literal('AssociateSubnetCidrBlock'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
