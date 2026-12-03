import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeClusterTracksRouter = t.router({
  getActionDescribeClusterTracks: t.procedure
    .input(
      z.object({
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeClusterTracks'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClusterTracks: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterTracks'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
