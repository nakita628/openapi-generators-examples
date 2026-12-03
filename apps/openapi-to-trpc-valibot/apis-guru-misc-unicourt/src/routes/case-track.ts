import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CaseTrackRequestSchema, CaseTrackSchema, SuccessSchema } from '../components'

const t = initTRPC.create()

export const caseTrackRouter = t.router({
  putCaseTrack: t.procedure
    .input(CaseTrackRequestSchema)
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseTrackCaseId: t.procedure
    .input(v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCaseTrackCaseId: t.procedure
    .input(v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
