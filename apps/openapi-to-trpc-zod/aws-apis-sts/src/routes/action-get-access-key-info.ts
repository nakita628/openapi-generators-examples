import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetAccessKeyInfoRouter = t.router({
  getActionGetAccessKeyInfo: t.procedure
    .input(
      z.object({
        AccessKeyId: z.string().regex(/[\w]*/).min(16).max(128),
        Action: z.literal('GetAccessKeyInfo'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccessKeyInfo: t.procedure
    .input(z.object({ Action: z.literal('GetAccessKeyInfo'), Version: z.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
