import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExportTasksRequestSchema, DescribeExportTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeExportTasksRouter = t.router({
  postXAmzTargetLogs20140328DescribeExportTasks: t.procedure
    .input(DescribeExportTasksRequestSchema)
    .output(DescribeExportTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
