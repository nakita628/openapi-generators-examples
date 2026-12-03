import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServiceRequestSchema, CreateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateServiceRouter = t.router({
  postXAmzTargetAppRunnerCreateService: t.procedure
    .input(CreateServiceRequestSchema)
    .output(CreateServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
