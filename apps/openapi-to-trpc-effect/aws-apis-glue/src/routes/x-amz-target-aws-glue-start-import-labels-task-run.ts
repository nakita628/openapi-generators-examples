import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartImportLabelsTaskRunRequestSchema,
  StartImportLabelsTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartImportLabelsTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartImportLabelsTaskRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartImportLabelsTaskRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartImportLabelsTaskRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
