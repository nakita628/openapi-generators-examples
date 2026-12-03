import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReplaceRouteTableAssociationRouter = t.router({
  getActionReplaceRouteTableAssociation: t.procedure
    .input(
      v.object({
        AssociationId: v.string(),
        DryRun: v.optional(v.boolean()),
        RouteTableId: v.string(),
        Action: v.literal('ReplaceRouteTableAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRouteTableAssociation: t.procedure
    .input(
      v.object({
        Action: v.literal('ReplaceRouteTableAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
