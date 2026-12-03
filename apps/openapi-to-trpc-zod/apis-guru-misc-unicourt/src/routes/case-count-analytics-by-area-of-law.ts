import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByAreaOfLawResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByAreaOfLawRouter = t.router({
  getCaseCountAnalyticsByAreaOfLaw: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByAreaOfLawResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
