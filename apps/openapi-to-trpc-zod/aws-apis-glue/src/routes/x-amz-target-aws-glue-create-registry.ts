import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRegistryInputSchema, CreateRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateRegistryRouter = t.router({
  postXAmzTargetAWSGlueCreateRegistry: t.procedure
    .input(CreateRegistryInputSchema)
    .output(CreateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
