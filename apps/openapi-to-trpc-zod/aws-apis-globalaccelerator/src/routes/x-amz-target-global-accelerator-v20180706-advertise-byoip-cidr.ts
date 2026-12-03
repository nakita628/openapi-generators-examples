import { initTRPC, TRPCError } from '@trpc/server'
import { AdvertiseByoipCidrRequestSchema, AdvertiseByoipCidrResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidr: t.procedure
    .input(AdvertiseByoipCidrRequestSchema)
    .output(AdvertiseByoipCidrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
