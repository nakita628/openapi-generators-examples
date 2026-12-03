import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetAccountSendingEnabledRouter = t.router({
  getActionGetAccountSendingEnabled: t.procedure
    .input(
      z.object({ Action: z.literal('GetAccountSendingEnabled'), Version: z.literal('2010-12-01') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountSendingEnabled: t.procedure
    .input(
      z.object({ Action: z.literal('GetAccountSendingEnabled'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
