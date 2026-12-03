import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetSendQuotaRouter = t.router({
  getActionGetSendQuota: t.procedure
    .input(v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSendQuota: t.procedure
    .input(v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
