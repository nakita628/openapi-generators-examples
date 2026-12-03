import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderTimeUpdatedSchema } from '../components'

const t = initTRPC.create()

export const orderTimeUpdatedRouter = t.router({
  postOrderTimeUpdated: t.procedure
    .input(Schema.toStandardSchemaV1(OrderTimeUpdatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
