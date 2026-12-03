import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheSubnetGroupRouter = t.router({
  getActionModifyCacheSubnetGroup: t.procedure
    .input(
      v.object({
        CacheSubnetGroupName: v.string(),
        CacheSubnetGroupDescription: v.optional(v.string()),
        SubnetIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('ModifyCacheSubnetGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheSubnetGroup: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyCacheSubnetGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
