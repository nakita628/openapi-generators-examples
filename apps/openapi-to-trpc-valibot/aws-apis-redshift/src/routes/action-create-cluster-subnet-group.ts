import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterSubnetGroupRouter = t.router({
  getActionCreateClusterSubnetGroup: t.procedure
    .input(
      v.object({
        ClusterSubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Description: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SubnetIds: v.array(v.intersect([StringSchema, v.any()])),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateClusterSubnetGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterSubnetGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CreateClusterSubnetGroup'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
