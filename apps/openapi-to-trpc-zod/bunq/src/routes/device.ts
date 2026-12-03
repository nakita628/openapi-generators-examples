import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeviceListingSchema, DeviceReadSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(DeviceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevice: t.procedure.output(z.array(DeviceListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
