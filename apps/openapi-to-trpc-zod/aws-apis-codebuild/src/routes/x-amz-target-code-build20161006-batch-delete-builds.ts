import { initTRPC, TRPCError } from '@trpc/server'
import { BatchDeleteBuildsInputSchema, BatchDeleteBuildsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchDeleteBuildsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchDeleteBuilds: t.procedure
    .input(BatchDeleteBuildsInputSchema)
    .output(BatchDeleteBuildsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
