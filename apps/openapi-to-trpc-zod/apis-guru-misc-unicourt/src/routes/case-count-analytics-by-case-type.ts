import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByCaseTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCaseTypeRouter = t.router({
  getCaseCountAnalyticsByCaseType: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByCaseTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
