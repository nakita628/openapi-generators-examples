import { initTRPC, TRPCError } from '@trpc/server'
import { DriverStatusSchema } from '../components'

const t = initTRPC.create()

export const driverAtDeliveryAddressRouter = t.router({
  putDriverAtDeliveryAddress: t.procedure.input(DriverStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
