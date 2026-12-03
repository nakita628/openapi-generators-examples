import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountVerificationReportResponseSchema,
  AccountVerificationRoutesRequestSchema,
  AccountVerificationRoutesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountVerificationRouter = t.router({
  getAccountVerificationReportsCode: t.procedure
    .input(z.object({ code: z.string().min(1) }))
    .output(AccountVerificationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerificationRoutes: t.procedure
    .input(AccountVerificationRoutesRequestSchema)
    .output(AccountVerificationRoutesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
