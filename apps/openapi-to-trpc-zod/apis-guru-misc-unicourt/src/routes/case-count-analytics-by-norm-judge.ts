import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByNormJudgeResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByNormJudgeRouter = t.router({
  getCaseCountAnalyticsByNormJudge: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByNormJudgeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
