import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateCodeRepositoryInputSchema, UpdateCodeRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerUpdateCodeRepository: t.procedure
    .input(UpdateCodeRepositoryInputSchema)
    .output(UpdateCodeRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
