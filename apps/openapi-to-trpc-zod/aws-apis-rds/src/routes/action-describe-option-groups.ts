import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeOptionGroupsRouter = t.router({
  getActionDescribeOptionGroups: t.procedure
    .input(
      z.object({
        OptionGroupName: z.string().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Marker: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        EngineName: z.string().exactOptional(),
        MajorEngineVersion: z.string().exactOptional(),
        Action: z.literal('DescribeOptionGroups'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeOptionGroups: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOptionGroups'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
