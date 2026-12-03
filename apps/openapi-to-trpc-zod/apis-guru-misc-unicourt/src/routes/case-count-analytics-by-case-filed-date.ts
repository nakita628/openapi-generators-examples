import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByCaseFiledDateResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCaseFiledDateRouter = t.router({
  getCaseCountAnalyticsByCaseFiledDate: t.procedure
    .input(
      z.object({
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.int().min(1),
        groupBy: z.enum(['Yearly', 'Quarterly', 'Monthly', 'Weekly']),
      }),
    )
    .output(CaseCountAnalyticsByCaseFiledDateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
