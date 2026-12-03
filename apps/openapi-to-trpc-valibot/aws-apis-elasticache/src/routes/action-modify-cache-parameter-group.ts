import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParameterNameValueSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheParameterGroupRouter = t.router({
  getActionModifyCacheParameterGroup: t.procedure
    .input(
      v.object({
        CacheParameterGroupName: v.string(),
        ParameterNameValues: v.array(v.intersect([ParameterNameValueSchema, v.any()])),
        Action: v.literal('ModifyCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
