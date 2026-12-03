import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetBuildsInputSchema, BatchGetBuildsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetBuildsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetBuilds: t.procedure
    .input(BatchGetBuildsInputSchema)
    .output(BatchGetBuildsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
