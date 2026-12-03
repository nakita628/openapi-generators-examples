import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRegistryInputSchema, UpdateRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateRegistryRouter = t.router({
  postXAmzTargetAWSGlueUpdateRegistry: t.procedure
    .input(UpdateRegistryInputSchema)
    .output(UpdateRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
