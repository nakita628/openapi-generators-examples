import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByCourtLocationResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCourtLocationRouter = t.router({
  getCaseCountAnalyticsByCourtLocation: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByCourtLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
