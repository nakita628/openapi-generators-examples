import { initTRPC, TRPCError } from '@trpc/server'
import { ReadyForPickupSchema } from '../components'

const t = initTRPC.create()

export const orderIsReadyForPickupRouter = t.router({
  putOrderIsReadyForPickup: t.procedure.input(ReadyForPickupSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
