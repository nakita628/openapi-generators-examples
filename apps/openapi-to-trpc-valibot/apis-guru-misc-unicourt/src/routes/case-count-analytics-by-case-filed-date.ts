import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CaseCountAnalyticsByCaseFiledDateResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCaseFiledDateRouter = t.router({
  getCaseCountAnalyticsByCaseFiledDate: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        groupBy: v.picklist(['Yearly', 'Quarterly', 'Monthly', 'Weekly']),
      }),
    )
    .output(CaseCountAnalyticsByCaseFiledDateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
