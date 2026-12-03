import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRepositoryInputSchema, CreateRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateRepositoryRouter = t.router({
  postXAmzTargetAwsProton20200720CreateRepository: t.procedure
    .input(CreateRepositoryInputSchema)
    .output(CreateRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
