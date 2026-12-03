import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAlgorithmInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteAlgorithmRouter = t.router({
  postXAmzTargetSageMakerDeleteAlgorithm: t.procedure
    .input(DeleteAlgorithmInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
