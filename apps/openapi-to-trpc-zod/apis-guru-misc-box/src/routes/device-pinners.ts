import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DevicePinnerSchema } from '../components'

const t = initTRPC.create()

export const devicePinnersRouter = t.router({
  getDevicePinnersDevicePinnerId: t.procedure
    .input(z.object({ device_pinner_id: z.string() }))
    .output(DevicePinnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicePinnersDevicePinnerId: t.procedure
    .input(z.object({ device_pinner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
