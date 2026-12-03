import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetBuildBatchesInputSchema, BatchGetBuildBatchesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetBuildBatchesRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetBuildBatches: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetBuildBatchesInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetBuildBatchesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
