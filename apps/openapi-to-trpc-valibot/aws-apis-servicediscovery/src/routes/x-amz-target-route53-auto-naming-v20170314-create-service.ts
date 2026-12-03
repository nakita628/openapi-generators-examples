import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServiceRequestSchema, CreateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreateServiceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreateService: t.procedure
    .input(CreateServiceRequestSchema)
    .output(CreateServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
