import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterNameValueSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheParameterGroupRouter = t.router({
  getActionModifyCacheParameterGroup: t.procedure
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        ParameterNameValues: z.array(z.intersection(ParameterNameValueSchema, z.any())),
        Action: z.literal('ModifyCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
