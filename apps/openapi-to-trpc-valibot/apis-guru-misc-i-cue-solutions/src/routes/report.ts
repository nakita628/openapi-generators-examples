import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortfolioModelSchema } from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportPerformanceSkuRationalizationPlanningLevelId: t.procedure
    .input(
      v.object({
        planningLevelId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(PortfolioModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPerformancePlanningLevelId: t.procedure
    .input(v.object({ planningLevelId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPlanningLevelOrganization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportPlanningLevelUser: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportUser: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
