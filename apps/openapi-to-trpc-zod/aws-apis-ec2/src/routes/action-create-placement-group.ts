import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlacementGroupRouter = t.router({
  getActionCreatePlacementGroup: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        GroupName: z.string().exactOptional(),
        Strategy: z.enum(['cluster', 'spread', 'partition']).exactOptional(),
        PartitionCount: z.int().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        SpreadLevel: z.enum(['host', 'rack']).exactOptional(),
        Action: z.literal('CreatePlacementGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlacementGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CreatePlacementGroup'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
