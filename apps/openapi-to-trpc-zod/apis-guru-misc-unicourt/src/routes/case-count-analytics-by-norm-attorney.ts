import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByNormAttorneyResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByNormAttorneyRouter = t.router({
  getCaseCountAnalyticsByNormAttorney: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
