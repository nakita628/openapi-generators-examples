import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderRejectedSchema } from '../components'

const t = initTRPC.create()

export const orderRejectedRouter = t.router({
  postOrderRejected: t.procedure
    .input(Schema.toStandardSchemaV1(OrderRejectedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
