import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteActionRequestSchema, DeleteActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteActionRouter = t.router({
  postXAmzTargetSageMakerDeleteAction: t.procedure
    .input(DeleteActionRequestSchema)
    .output(DeleteActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
