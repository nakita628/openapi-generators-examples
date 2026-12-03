import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateInstanceCustomHealthStatusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatus: t.procedure
    .input(UpdateInstanceCustomHealthStatusRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
