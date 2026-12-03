import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAlgorithmInputSchema, CreateAlgorithmOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAlgorithmRouter = t.router({
  postXAmzTargetSageMakerCreateAlgorithm: t.procedure
    .input(CreateAlgorithmInputSchema)
    .output(CreateAlgorithmOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
