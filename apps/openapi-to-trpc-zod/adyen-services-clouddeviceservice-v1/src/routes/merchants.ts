import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectedDevicesResponseSchema, DeviceStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  getMerchantsMerchantAccountConnectedDevices: t.procedure
    .input(z.object({ merchantAccount: z.string(), store: z.string().exactOptional() }))
    .output(ConnectedDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdAsync: t.procedure
    .input(z.object({ merchantAccount: z.string(), deviceId: z.string(), body: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantAccountDevicesDeviceIdStatus: t.procedure
    .input(z.object({ merchantAccount: z.string(), deviceId: z.string() }))
    .output(DeviceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdSync: t.procedure
    .input(z.object({ merchantAccount: z.string(), deviceId: z.string(), body: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
