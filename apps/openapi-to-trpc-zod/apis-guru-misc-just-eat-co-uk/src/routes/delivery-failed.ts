import { initTRPC, TRPCError } from '@trpc/server'
import { AttemptedDeliveryCreatedSchema } from '../components'

const t = initTRPC.create()

export const deliveryFailedRouter = t.router({
  putDeliveryFailed: t.procedure.input(AttemptedDeliveryCreatedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
