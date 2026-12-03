import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseUpdateRequestSchema, CaseUpdateSchema } from '../components'

const t = initTRPC.create()

export const caseUpdateRouter = t.router({
  putCaseUpdate: t.procedure
    .input(CaseUpdateRequestSchema)
    .output(CaseUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseUpdateCaseId: t.procedure
    .input(z.object({ caseId: z.string().length(18) }))
    .output(CaseUpdateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
