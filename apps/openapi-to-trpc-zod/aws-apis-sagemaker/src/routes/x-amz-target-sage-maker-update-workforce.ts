import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWorkforceRequestSchema, UpdateWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateWorkforceRouter = t.router({
  postXAmzTargetSageMakerUpdateWorkforce: t.procedure
    .input(UpdateWorkforceRequestSchema)
    .output(UpdateWorkforceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
