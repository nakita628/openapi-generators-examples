import { initTRPC, TRPCError } from '@trpc/server'
import { GetEnvironmentInputSchema, GetEnvironmentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetEnvironmentRouter = t.router({
  postXAmzTargetAwsProton20200720GetEnvironment: t.procedure
    .input(GetEnvironmentInputSchema)
    .output(GetEnvironmentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
