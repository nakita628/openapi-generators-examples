import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelCardRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelCardRouter = t.router({
  postXAmzTargetSageMakerDeleteModelCard: t.procedure
    .input(DeleteModelCardRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
