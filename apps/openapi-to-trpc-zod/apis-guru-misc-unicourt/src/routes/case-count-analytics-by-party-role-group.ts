import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseCountAnalyticsByPartyRoleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByPartyRoleGroupRouter = t.router({
  getCaseCountAnalyticsByPartyRoleGroup: t.procedure
    .input(z.object({ q: z.string().max(2048).exactOptional(), pageNumber: z.int().min(1) }))
    .output(CaseCountAnalyticsByPartyRoleGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
