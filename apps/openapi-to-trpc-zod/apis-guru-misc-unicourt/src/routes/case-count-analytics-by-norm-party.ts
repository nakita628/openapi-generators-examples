import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByNormPartyResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByNormPartyRouter = t.router({
  getCaseCountAnalyticsByNormParty: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByNormPartyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
