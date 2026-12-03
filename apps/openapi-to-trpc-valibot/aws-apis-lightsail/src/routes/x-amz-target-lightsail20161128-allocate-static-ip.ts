import { initTRPC, TRPCError } from '@trpc/server'
import { AllocateStaticIpRequestSchema, AllocateStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AllocateStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128AllocateStaticIp: t.procedure
    .input(AllocateStaticIpRequestSchema)
    .output(AllocateStaticIpResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
