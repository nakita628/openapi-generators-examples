import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceRequestSchema, UpdateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdateServiceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdateService: t.procedure
    .input(UpdateServiceRequestSchema)
    .output(UpdateServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
