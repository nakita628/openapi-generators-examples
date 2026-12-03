import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetCallerIdentityRouter = t.router({
  getActionGetCallerIdentity: t.procedure
    .input(z.object({ Action: z.literal('GetCallerIdentity'), Version: z.literal('2011-06-15') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCallerIdentity: t.procedure
    .input(z.object({ Action: z.literal('GetCallerIdentity'), Version: z.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
