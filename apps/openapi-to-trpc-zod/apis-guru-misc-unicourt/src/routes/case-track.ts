import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ caseId: z.string().length(18) }))
    .output(CaseTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCaseTrackCaseId: t.procedure
    .input(z.object({ caseId: z.string().length(18) }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
