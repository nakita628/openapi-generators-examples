import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGenerateCredentialReportRouter = t.router({
  getActionGenerateCredentialReport: t.procedure
    .input(
      z.object({ Action: z.literal('GenerateCredentialReport'), Version: z.literal('2010-05-08') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGenerateCredentialReport: t.procedure
    .input(
      z.object({ Action: z.literal('GenerateCredentialReport'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
