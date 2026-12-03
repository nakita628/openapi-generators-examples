import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeClusterVersionsRouter = t.router({
  getActionDescribeClusterVersions: t.procedure
    .input(
      v.object({
        ClusterVersion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterParameterGroupFamily: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DescribeClusterVersions'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClusterVersions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeClusterVersions'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
