import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheSecurityGroupRouter = t.router({
  getActionCreateCacheSecurityGroup: t.procedure
    .input(
      v.object({
        CacheSecurityGroupName: v.string(),
        Description: v.string(),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateCacheSecurityGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheSecurityGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CreateCacheSecurityGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
