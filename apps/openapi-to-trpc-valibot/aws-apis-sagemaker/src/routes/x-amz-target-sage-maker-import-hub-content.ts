import { initTRPC, TRPCError } from '@trpc/server'
import { ImportHubContentRequestSchema, ImportHubContentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerImportHubContentRouter = t.router({
  postXAmzTargetSageMakerImportHubContent: t.procedure
    .input(ImportHubContentRequestSchema)
    .output(ImportHubContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
