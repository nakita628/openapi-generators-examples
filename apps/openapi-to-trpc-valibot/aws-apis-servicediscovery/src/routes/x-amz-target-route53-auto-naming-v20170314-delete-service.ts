import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServiceRequestSchema, DeleteServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314DeleteServiceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314DeleteService: t.procedure
    .input(DeleteServiceRequestSchema)
    .output(DeleteServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
