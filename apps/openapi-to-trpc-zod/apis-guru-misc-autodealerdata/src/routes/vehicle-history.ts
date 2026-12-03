import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HistoryRespSchema } from '../components'

const t = initTRPC.create()

export const vehicleHistoryRouter = t.router({
  getVehicleHistory: t.procedure
    .input(z.object({ jwt: z.string(), vin: z.string() }))
    .output(HistoryRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
