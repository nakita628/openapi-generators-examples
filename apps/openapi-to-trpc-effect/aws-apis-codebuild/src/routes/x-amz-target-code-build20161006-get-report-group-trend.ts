import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetReportGroupTrendInputSchema, GetReportGroupTrendOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006GetReportGroupTrendRouter = t.router({
  postXAmzTargetCodeBuild20161006GetReportGroupTrend: t.procedure
    .input(Schema.toStandardSchemaV1(GetReportGroupTrendInputSchema))
    .output(Schema.toStandardSchemaV1(GetReportGroupTrendOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
