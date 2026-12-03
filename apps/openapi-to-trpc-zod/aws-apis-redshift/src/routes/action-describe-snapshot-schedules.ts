import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSnapshotSchedulesRouter = t.router({
  getActionDescribeSnapshotSchedules: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        TagKeys: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        TagValues: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeSnapshotSchedules'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshotSchedules: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeSnapshotSchedules'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
