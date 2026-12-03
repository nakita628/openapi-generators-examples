import { initTRPC, TRPCError } from '@trpc/server'
import {
  ReportTaskRunnerHeartbeatInputSchema,
  ReportTaskRunnerHeartbeatOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineReportTaskRunnerHeartbeatRouter = t.router({
  postXAmzTargetDataPipelineReportTaskRunnerHeartbeat: t.procedure
    .input(ReportTaskRunnerHeartbeatInputSchema)
    .output(ReportTaskRunnerHeartbeatOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
