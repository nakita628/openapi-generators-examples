import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEdgePackagingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEdgePackagingJobRouter = t.router({
  postXAmzTargetSageMakerCreateEdgePackagingJob: t.procedure
    .input(CreateEdgePackagingJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
