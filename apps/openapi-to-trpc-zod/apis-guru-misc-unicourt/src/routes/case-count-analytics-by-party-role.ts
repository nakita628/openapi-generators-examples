import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByPartyRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByPartyRoleRouter = t.router({
  getCaseCountAnalyticsByPartyRole: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByPartyRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
