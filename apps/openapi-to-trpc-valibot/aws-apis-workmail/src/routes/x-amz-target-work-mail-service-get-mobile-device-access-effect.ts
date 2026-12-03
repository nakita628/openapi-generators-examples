import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMobileDeviceAccessEffectRequestSchema,
  GetMobileDeviceAccessEffectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMobileDeviceAccessEffectRouter = t.router({
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffect: t.procedure
    .input(GetMobileDeviceAccessEffectRequestSchema)
    .output(GetMobileDeviceAccessEffectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
