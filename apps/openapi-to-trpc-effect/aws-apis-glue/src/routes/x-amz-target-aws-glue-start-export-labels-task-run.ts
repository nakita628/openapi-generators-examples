import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartExportLabelsTaskRunRequestSchema,
  StartExportLabelsTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartExportLabelsTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartExportLabelsTaskRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartExportLabelsTaskRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartExportLabelsTaskRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
