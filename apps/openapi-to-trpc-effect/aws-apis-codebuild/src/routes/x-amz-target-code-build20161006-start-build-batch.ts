import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartBuildBatchInputSchema, StartBuildBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006StartBuildBatchRouter = t.router({
  postXAmzTargetCodeBuild20161006StartBuildBatch: t.procedure
    .input(Schema.toStandardSchemaV1(StartBuildBatchInputSchema))
    .output(Schema.toStandardSchemaV1(StartBuildBatchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
