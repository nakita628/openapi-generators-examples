import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetCallerIdentityRouter = t.router({
  getActionGetCallerIdentity: t.procedure
    .input(v.object({ Action: v.literal('GetCallerIdentity'), Version: v.literal('2011-06-15') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCallerIdentity: t.procedure
    .input(v.object({ Action: v.literal('GetCallerIdentity'), Version: v.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
