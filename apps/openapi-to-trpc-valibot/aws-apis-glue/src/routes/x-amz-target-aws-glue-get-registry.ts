import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegistryInputSchema, GetRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetRegistryRouter = t.router({
  postXAmzTargetAWSGlueGetRegistry: t.procedure
    .input(GetRegistryInputSchema)
    .output(GetRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
