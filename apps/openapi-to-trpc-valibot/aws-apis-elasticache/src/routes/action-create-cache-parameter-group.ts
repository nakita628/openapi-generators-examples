import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheParameterGroupRouter = t.router({
  getActionCreateCacheParameterGroup: t.procedure
    .input(
      v.object({
        CacheParameterGroupName: v.string(),
        CacheParameterGroupFamily: v.string(),
        Description: v.string(),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
