import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCacheSubnetGroupRouter = t.router({
  getActionDeleteCacheSubnetGroup: t.procedure
    .input(
      z.object({
        CacheSubnetGroupName: z.string(),
        Action: z.literal('DeleteCacheSubnetGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheSubnetGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
