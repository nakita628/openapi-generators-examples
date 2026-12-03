import { initTRPC, TRPCError } from '@trpc/server'
import { GetComputeAuthTokenInputSchema, GetComputeAuthTokenOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetComputeAuthTokenRouter = t.router({
  postXAmzTargetGameLiftGetComputeAuthToken: t.procedure
    .input(GetComputeAuthTokenInputSchema)
    .output(GetComputeAuthTokenOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
