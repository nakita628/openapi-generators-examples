import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByCaseTypeGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCaseTypeGroupRouter = t.router({
  getCaseCountAnalyticsByCaseTypeGroup: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByCaseTypeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
