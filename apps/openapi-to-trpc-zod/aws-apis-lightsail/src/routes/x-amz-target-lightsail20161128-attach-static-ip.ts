import { initTRPC, TRPCError } from '@trpc/server'
import { AttachStaticIpRequestSchema, AttachStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128AttachStaticIp: t.procedure
    .input(AttachStaticIpRequestSchema)
    .output(AttachStaticIpResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
