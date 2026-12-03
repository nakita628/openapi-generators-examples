import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DevicePinnerSchema } from '../components'

const t = initTRPC.create()

export const devicePinnersRouter = t.router({
  getDevicePinnersDevicePinnerId: t.procedure
    .input(v.object({ device_pinner_id: v.string() }))
    .output(DevicePinnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicePinnersDevicePinnerId: t.procedure
    .input(v.object({ device_pinner_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
