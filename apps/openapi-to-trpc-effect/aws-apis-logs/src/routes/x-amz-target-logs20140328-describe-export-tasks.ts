import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExportTasksRequestSchema, DescribeExportTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeExportTasksRouter = t.router({
  postXAmzTargetLogs20140328DescribeExportTasks: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExportTasksRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExportTasksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
