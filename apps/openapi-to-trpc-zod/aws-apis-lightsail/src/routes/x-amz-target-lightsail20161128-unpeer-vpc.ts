import { initTRPC, TRPCError } from '@trpc/server'
import { UnpeerVpcRequestSchema, UnpeerVpcResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UnpeerVpcRouter = t.router({
  postXAmzTargetLightsail20161128UnpeerVpc: t.procedure
    .input(UnpeerVpcRequestSchema)
    .output(UnpeerVpcResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
