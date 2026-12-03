import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VolumeIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVolumesModificationsRouter = t.router({
  getActionDescribeVolumesModifications: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VolumeId: z.array(z.intersection(VolumeIdSchema, z.any())).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().exactOptional(),
        Action: z.literal('DescribeVolumesModifications'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVolumesModifications: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVolumesModifications'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
