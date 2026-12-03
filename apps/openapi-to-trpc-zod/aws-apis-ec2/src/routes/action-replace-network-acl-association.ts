import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionReplaceNetworkAclAssociationRouter = t.router({
  getActionReplaceNetworkAclAssociation: t.procedure
    .input(
      z.object({
        AssociationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        NetworkAclId: z.string(),
        Action: z.literal('ReplaceNetworkAclAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceNetworkAclAssociation: t.procedure
    .input(
      z.object({
        Action: z.literal('ReplaceNetworkAclAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
