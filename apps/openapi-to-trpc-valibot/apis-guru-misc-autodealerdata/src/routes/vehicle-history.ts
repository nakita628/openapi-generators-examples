import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HistoryRespSchema } from '../components'

const t = initTRPC.create()

export const vehicleHistoryRouter = t.router({
  getVehicleHistory: t.procedure
    .input(v.object({ jwt: v.string(), vin: v.string() }))
    .output(HistoryRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
