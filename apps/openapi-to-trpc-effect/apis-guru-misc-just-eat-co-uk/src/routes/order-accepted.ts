import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderAcceptedSchema } from '../components'

const t = initTRPC.create()

export const orderAcceptedRouter = t.router({
  postOrderAccepted: t.procedure
    .input(Schema.toStandardSchemaV1(OrderAcceptedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
