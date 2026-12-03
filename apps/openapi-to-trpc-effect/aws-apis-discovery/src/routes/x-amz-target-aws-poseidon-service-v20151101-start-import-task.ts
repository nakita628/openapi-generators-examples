import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartImportTaskRequestSchema, StartImportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartImportTaskRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartImportTask: t.procedure
    .input(Schema.toStandardSchemaV1(StartImportTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(StartImportTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
