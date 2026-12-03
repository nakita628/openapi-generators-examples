import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCacheParameterGroupRouter = t.router({
  getActionDeleteCacheParameterGroup: t.procedure
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        Action: z.literal('DeleteCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
