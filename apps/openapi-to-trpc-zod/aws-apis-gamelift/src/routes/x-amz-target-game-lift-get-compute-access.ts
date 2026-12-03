import { initTRPC, TRPCError } from '@trpc/server'
import { GetComputeAccessInputSchema, GetComputeAccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetComputeAccessRouter = t.router({
  postXAmzTargetGameLiftGetComputeAccess: t.procedure
    .input(GetComputeAccessInputSchema)
    .output(GetComputeAccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
