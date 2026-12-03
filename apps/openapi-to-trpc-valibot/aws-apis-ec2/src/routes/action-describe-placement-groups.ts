import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, PlacementGroupIdSchema, PlacementGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePlacementGroupsRouter = t.router({
  getActionDescribePlacementGroups: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        GroupName: v.optional(v.array(PlacementGroupNameSchema)),
        GroupId: v.optional(v.array(v.intersect([PlacementGroupIdSchema, v.any()]))),
        Action: v.literal('DescribePlacementGroups'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePlacementGroups: t.procedure
    .input(
      v.object({ Action: v.literal('DescribePlacementGroups'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
