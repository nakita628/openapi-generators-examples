import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RetryBuildBatchInputSchema, RetryBuildBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006RetryBuildBatchRouter = t.router({
  postXAmzTargetCodeBuild20161006RetryBuildBatch: t.procedure
    .input(Schema.toStandardSchemaV1(RetryBuildBatchInputSchema))
    .output(Schema.toStandardSchemaV1(RetryBuildBatchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
