import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterSubnetGroupRouter = t.router({
  getActionModifyClusterSubnetGroup: t.procedure
    .input(
      v.object({
        ClusterSubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SubnetIds: v.array(v.intersect([StringSchema, v.any()])),
        Action: v.literal('ModifyClusterSubnetGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterSubnetGroup: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyClusterSubnetGroup'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
