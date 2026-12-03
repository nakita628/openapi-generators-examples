import { initTRPC, TRPCError } from '@trpc/server'
import { DriverLocationSchema } from '../components'

const t = initTRPC.create()

export const driverLocationRouter = t.router({
  putDriverLocation: t.procedure.input(DriverLocationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
