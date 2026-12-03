import { initTRPC, TRPCError } from '@trpc/server'
import { StopBuildBatchInputSchema, StopBuildBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006StopBuildBatchRouter = t.router({
  postXAmzTargetCodeBuild20161006StopBuildBatch: t.procedure
    .input(StopBuildBatchInputSchema)
    .output(StopBuildBatchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
