import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReplaceNetworkAclAssociationRouter = t.router({
  getActionReplaceNetworkAclAssociation: t.procedure
    .input(
      v.object({
        AssociationId: v.string(),
        DryRun: v.optional(v.boolean()),
        NetworkAclId: v.string(),
        Action: v.literal('ReplaceNetworkAclAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceNetworkAclAssociation: t.procedure
    .input(
      v.object({
        Action: v.literal('ReplaceNetworkAclAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
