import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PortfolioModelSchema } from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportPerformanceSkuRationalizationPlanningLevelId: t.procedure
    .input(z.object({ planningLevelId: z.int32() }))
    .output(z.array(PortfolioModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPerformancePlanningLevelId: t.procedure
    .input(z.object({ planningLevelId: z.string() }))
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
