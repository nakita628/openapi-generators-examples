import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExportTasksRequestSchema, DescribeExportTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasks: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExportTasksRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExportTasksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
