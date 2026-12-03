import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRepositoryInputSchema, DeleteRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteRepositoryRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteRepository: t.procedure
    .input(DeleteRepositoryInputSchema)
    .output(DeleteRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
