import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanRespSchema } from '../components'

const t = initTRPC.create()

export const vehicleSeenRouter = t.router({
  getVehicleSeen: t.procedure
    .input(z.object({ jwt: z.string(), vin: z.string(), afterDate: z.iso.date() }))
    .output(BooleanRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
