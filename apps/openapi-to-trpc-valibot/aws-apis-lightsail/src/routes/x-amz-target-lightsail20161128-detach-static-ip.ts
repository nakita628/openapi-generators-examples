import { initTRPC, TRPCError } from '@trpc/server'
import { DetachStaticIpRequestSchema, DetachStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128DetachStaticIp: t.procedure
    .input(DetachStaticIpRequestSchema)
    .output(DetachStaticIpResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
