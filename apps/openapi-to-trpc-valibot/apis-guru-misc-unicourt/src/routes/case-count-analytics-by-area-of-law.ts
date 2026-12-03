import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CaseCountAnalyticsByAreaOfLawResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByAreaOfLawRouter = t.router({
  getCaseCountAnalyticsByAreaOfLaw: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(CaseCountAnalyticsByAreaOfLawResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
