import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionReplaceRouteTableAssociationRouter = t.router({
  getActionReplaceRouteTableAssociation: t.procedure
    .input(
      z.object({
        AssociationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        RouteTableId: z.string(),
        Action: z.literal('ReplaceRouteTableAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRouteTableAssociation: t.procedure
    .input(
      z.object({
        Action: z.literal('ReplaceRouteTableAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
