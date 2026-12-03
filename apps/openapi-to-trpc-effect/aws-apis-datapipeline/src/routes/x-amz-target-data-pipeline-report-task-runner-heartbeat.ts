import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ReportTaskRunnerHeartbeatInputSchema,
  ReportTaskRunnerHeartbeatOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineReportTaskRunnerHeartbeatRouter = t.router({
  postXAmzTargetDataPipelineReportTaskRunnerHeartbeat: t.procedure
    .input(Schema.toStandardSchemaV1(ReportTaskRunnerHeartbeatInputSchema))
    .output(Schema.toStandardSchemaV1(ReportTaskRunnerHeartbeatOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
