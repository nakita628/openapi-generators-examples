import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByCourtTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCourtTypeRouter = t.router({
  getCaseCountAnalyticsByCourtType: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByCourtTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
