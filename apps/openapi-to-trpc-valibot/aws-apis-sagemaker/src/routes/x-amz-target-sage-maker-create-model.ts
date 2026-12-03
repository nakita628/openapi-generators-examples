import { initTRPC, TRPCError } from '@trpc/server'
import { CreateModelInputSchema, CreateModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelRouter = t.router({
  postXAmzTargetSageMakerCreateModel: t.procedure
    .input(CreateModelInputSchema)
    .output(CreateModelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
