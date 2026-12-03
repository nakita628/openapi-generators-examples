import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, PlacementGroupIdSchema, PlacementGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePlacementGroupsRouter = t.router({
  getActionDescribePlacementGroups: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        GroupName: z.array(PlacementGroupNameSchema).exactOptional(),
        GroupId: z.array(z.intersection(PlacementGroupIdSchema, z.any())).exactOptional(),
        Action: z.literal('DescribePlacementGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePlacementGroups: t.procedure
    .input(
      z.object({ Action: z.literal('DescribePlacementGroups'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
