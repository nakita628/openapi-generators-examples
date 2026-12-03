import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetAccessKeyLastUsedRouter = t.router({
  getActionGetAccessKeyLastUsed: t.procedure
    .input(
      z.object({
        AccessKeyId: z.string().regex(/[\w]+/).min(16).max(128),
        Action: z.literal('GetAccessKeyLastUsed'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccessKeyLastUsed: t.procedure
    .input(
      z.object({ Action: z.literal('GetAccessKeyLastUsed'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
