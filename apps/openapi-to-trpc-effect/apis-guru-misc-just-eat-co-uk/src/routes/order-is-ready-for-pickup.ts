import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReadyForPickupSchema } from '../components'

const t = initTRPC.create()

export const orderIsReadyForPickupRouter = t.router({
  putOrderIsReadyForPickup: t.procedure
    .input(Schema.toStandardSchemaV1(ReadyForPickupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
