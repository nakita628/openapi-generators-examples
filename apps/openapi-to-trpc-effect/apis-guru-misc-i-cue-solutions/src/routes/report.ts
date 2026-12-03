import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PortfolioModelSchema } from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportPerformanceSkuRationalizationPlanningLevelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ planningLevelId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPerformancePlanningLevelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ planningLevelId: Schema.String })))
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
