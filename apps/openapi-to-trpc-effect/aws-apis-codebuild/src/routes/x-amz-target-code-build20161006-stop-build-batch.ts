import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopBuildBatchInputSchema, StopBuildBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006StopBuildBatchRouter = t.router({
  postXAmzTargetCodeBuild20161006StopBuildBatch: t.procedure
    .input(Schema.toStandardSchemaV1(StopBuildBatchInputSchema))
    .output(Schema.toStandardSchemaV1(StopBuildBatchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
