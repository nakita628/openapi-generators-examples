import { initTRPC, TRPCError } from '@trpc/server'
import { PeerVpcRequestSchema, PeerVpcResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128PeerVpcRouter = t.router({
  postXAmzTargetLightsail20161128PeerVpc: t.procedure
    .input(PeerVpcRequestSchema)
    .output(PeerVpcResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
