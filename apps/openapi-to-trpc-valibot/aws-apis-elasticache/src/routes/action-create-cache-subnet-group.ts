import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheSubnetGroupRouter = t.router({
  getActionCreateCacheSubnetGroup: t.procedure
    .input(
      v.object({
        CacheSubnetGroupName: v.string(),
        CacheSubnetGroupDescription: v.string(),
        SubnetIds: v.array(v.intersect([StringSchema, v.any()])),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateCacheSubnetGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheSubnetGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CreateCacheSubnetGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
