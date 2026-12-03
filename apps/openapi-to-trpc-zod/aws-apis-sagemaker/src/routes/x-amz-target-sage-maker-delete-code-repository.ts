import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCodeRepositoryInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerDeleteCodeRepository: t.procedure
    .input(DeleteCodeRepositoryInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
