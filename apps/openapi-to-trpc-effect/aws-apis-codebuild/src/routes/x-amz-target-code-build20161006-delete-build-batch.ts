import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBuildBatchInputSchema, DeleteBuildBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteBuildBatchRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteBuildBatch: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBuildBatchInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteBuildBatchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
