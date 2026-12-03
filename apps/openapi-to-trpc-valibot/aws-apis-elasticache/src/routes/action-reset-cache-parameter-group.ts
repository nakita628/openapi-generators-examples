import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParameterNameValueSchema } from '../components'

const t = initTRPC.create()

export const ActionResetCacheParameterGroupRouter = t.router({
  getActionResetCacheParameterGroup: t.procedure
    .input(
      v.object({
        CacheParameterGroupName: v.string(),
        ResetAllParameters: v.optional(v.boolean()),
        ParameterNameValues: v.optional(v.array(v.intersect([ParameterNameValueSchema, v.any()]))),
        Action: v.literal('ResetCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetCacheParameterGroup: t.procedure
    .input(
      v.object({ Action: v.literal('ResetCacheParameterGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
