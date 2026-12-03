import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEnvironmentInputSchema, DeleteEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironment: t.procedure
    .input(DeleteEnvironmentInputSchema)
    .output(DeleteEnvironmentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
