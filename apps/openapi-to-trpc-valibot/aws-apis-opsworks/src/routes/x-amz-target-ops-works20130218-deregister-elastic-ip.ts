import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterElasticIpRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterElasticIp: t.procedure
    .input(DeregisterElasticIpRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
