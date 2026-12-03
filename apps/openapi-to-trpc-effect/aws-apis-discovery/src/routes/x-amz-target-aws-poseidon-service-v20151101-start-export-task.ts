import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartExportTaskRequestSchema, StartExportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartExportTaskRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartExportTask: t.procedure
    .input(Schema.toStandardSchemaV1(StartExportTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(StartExportTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
