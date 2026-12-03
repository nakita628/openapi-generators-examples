import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CaseCountAnalyticsByNormAttorneyResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByNormAttorneyRouter = t.router({
  getCaseCountAnalyticsByNormAttorney: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
      }),
    )
    .output(CaseCountAnalyticsByNormAttorneyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
