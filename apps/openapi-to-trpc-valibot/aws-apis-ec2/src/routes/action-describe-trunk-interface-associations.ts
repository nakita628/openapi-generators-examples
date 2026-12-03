import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, TrunkInterfaceAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTrunkInterfaceAssociationsRouter = t.router({
  getActionDescribeTrunkInterfaceAssociations: t.procedure
    .input(
      v.object({
        AssociationId: v.optional(
          v.array(v.intersect([TrunkInterfaceAssociationIdSchema, v.any()])),
        ),
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(255))),
        Action: v.literal('DescribeTrunkInterfaceAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrunkInterfaceAssociations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeTrunkInterfaceAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
