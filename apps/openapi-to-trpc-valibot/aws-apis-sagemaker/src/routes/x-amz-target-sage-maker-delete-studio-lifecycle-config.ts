import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStudioLifecycleConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteStudioLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteStudioLifecycleConfig: t.procedure
    .input(DeleteStudioLifecycleConfigRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
