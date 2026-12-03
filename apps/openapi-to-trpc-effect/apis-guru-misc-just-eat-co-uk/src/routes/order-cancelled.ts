import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderCancelledSchema } from '../components'

const t = initTRPC.create()

export const orderCancelledRouter = t.router({
  postOrderCancelled: t.procedure
    .input(Schema.toStandardSchemaV1(OrderCancelledSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
