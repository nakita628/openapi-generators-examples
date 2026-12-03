import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportTaskProgressInputSchema, ReportTaskProgressOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineReportTaskProgressRouter = t.router({
  postXAmzTargetDataPipelineReportTaskProgress: t.procedure
    .input(Schema.toStandardSchemaV1(ReportTaskProgressInputSchema))
    .output(Schema.toStandardSchemaV1(ReportTaskProgressOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
