import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectedDevicesResponseSchema, DeviceStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  getMerchantsMerchantAccountConnectedDevices: t.procedure
    .input(v.object({ merchantAccount: v.string(), store: v.optional(v.string()) }))
    .output(ConnectedDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdAsync: t.procedure
    .input(v.object({ merchantAccount: v.string(), deviceId: v.string(), body: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantAccountDevicesDeviceIdStatus: t.procedure
    .input(v.object({ merchantAccount: v.string(), deviceId: v.string() }))
    .output(DeviceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdSync: t.procedure
    .input(v.object({ merchantAccount: v.string(), deviceId: v.string(), body: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
