import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeGlobalReplicationGroupsRouter = t.router({
  getActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupId: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        ShowMemberInfo: z.boolean().exactOptional(),
        Action: z.literal('DescribeGlobalReplicationGroups'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeGlobalReplicationGroups'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
