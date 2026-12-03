import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateActionRequestSchema, UpdateActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateActionRouter = t.router({
  postXAmzTargetSageMakerUpdateAction: t.procedure
    .input(UpdateActionRequestSchema)
    .output(UpdateActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
