import { initTRPC, TRPCError } from '@trpc/server'
import { GetReportGroupTrendInputSchema, GetReportGroupTrendOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006GetReportGroupTrendRouter = t.router({
  postXAmzTargetCodeBuild20161006GetReportGroupTrend: t.procedure
    .input(GetReportGroupTrendInputSchema)
    .output(GetReportGroupTrendOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
