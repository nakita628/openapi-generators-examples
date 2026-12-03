import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateHubRequestSchema, UpdateHubResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateHubRouter = t.router({
  postXAmzTargetSageMakerUpdateHub: t.procedure
    .input(UpdateHubRequestSchema)
    .output(UpdateHubResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
