import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceRequestSchema, GetServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314GetServiceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314GetService: t.procedure
    .input(GetServiceRequestSchema)
    .output(GetServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
