import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlacementGroupRouter = t.router({
  getActionCreatePlacementGroup: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        GroupName: v.optional(v.string()),
        Strategy: v.optional(v.picklist(['cluster', 'spread', 'partition'])),
        PartitionCount: v.optional(v.pipe(v.number(), v.integer())),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        SpreadLevel: v.optional(v.picklist(['host', 'rack'])),
        Action: v.literal('CreatePlacementGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlacementGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CreatePlacementGroup'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
