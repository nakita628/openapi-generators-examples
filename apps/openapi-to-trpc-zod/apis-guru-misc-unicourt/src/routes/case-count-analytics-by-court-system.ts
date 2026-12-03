import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByCourtSystemResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCourtSystemRouter = t.router({
  getCaseCountAnalyticsByCourtSystem: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByCourtSystemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
