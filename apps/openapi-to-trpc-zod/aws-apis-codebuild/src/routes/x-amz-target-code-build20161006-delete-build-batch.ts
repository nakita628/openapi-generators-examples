import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBuildBatchInputSchema, DeleteBuildBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteBuildBatchRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteBuildBatch: t.procedure
    .input(DeleteBuildBatchInputSchema)
    .output(DeleteBuildBatchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
