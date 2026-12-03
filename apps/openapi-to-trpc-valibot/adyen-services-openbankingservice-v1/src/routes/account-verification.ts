import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountVerificationReportResponseSchema,
  AccountVerificationRoutesRequestSchema,
  AccountVerificationRoutesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountVerificationRouter = t.router({
  getAccountVerificationReportsCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.minCodePoints(1)) }))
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
