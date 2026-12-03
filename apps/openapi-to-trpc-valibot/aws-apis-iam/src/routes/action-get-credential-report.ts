import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetCredentialReportRouter = t.router({
  getActionGetCredentialReport: t.procedure
    .input(v.object({ Action: v.literal('GetCredentialReport'), Version: v.literal('2010-05-08') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCredentialReport: t.procedure
    .input(v.object({ Action: v.literal('GetCredentialReport'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
