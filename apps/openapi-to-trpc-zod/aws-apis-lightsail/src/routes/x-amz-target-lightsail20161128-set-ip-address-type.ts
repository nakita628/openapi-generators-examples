import { initTRPC, TRPCError } from '@trpc/server'
import { SetIpAddressTypeRequestSchema, SetIpAddressTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128SetIpAddressTypeRouter = t.router({
  postXAmzTargetLightsail20161128SetIpAddressType: t.procedure
    .input(SetIpAddressTypeRequestSchema)
    .output(SetIpAddressTypeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
