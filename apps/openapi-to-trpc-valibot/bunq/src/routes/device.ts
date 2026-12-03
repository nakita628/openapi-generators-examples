import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeviceListingSchema, DeviceReadSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(DeviceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevice: t.procedure.output(v.array(DeviceListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
