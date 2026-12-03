import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHubRequestSchema, CreateHubResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateHubRouter = t.router({
  postXAmzTargetSageMakerCreateHub: t.procedure
    .input(CreateHubRequestSchema)
    .output(CreateHubResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
