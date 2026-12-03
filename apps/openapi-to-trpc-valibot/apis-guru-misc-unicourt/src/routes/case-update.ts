import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseUpdateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
