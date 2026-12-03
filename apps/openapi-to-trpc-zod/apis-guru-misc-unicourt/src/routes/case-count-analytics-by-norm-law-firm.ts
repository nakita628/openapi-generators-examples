import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByNormLawFirmResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByNormLawFirmRouter = t.router({
  getCaseCountAnalyticsByNormLawFirm: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByNormLawFirmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
