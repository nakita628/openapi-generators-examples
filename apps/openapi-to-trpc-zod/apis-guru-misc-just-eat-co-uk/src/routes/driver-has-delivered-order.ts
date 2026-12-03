import { initTRPC, TRPCError } from '@trpc/server'
import { DriverStatusSchema } from '../components'

const t = initTRPC.create()

export const driverHasDeliveredOrderRouter = t.router({
  putDriverHasDeliveredOrder: t.procedure.input(DriverStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
