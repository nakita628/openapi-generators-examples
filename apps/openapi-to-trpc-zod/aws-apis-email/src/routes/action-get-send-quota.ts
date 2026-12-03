import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetSendQuotaRouter = t.router({
  getActionGetSendQuota: t.procedure
    .input(z.object({ Action: z.literal('GetSendQuota'), Version: z.literal('2010-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSendQuota: t.procedure
    .input(z.object({ Action: z.literal('GetSendQuota'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
