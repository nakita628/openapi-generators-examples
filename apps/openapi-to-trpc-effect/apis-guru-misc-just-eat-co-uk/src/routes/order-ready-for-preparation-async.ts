import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderReadyForPreparationSchema } from '../components'

const t = initTRPC.create()

export const orderReadyForPreparationAsyncRouter = t.router({
  postOrderReadyForPreparationAsync: t.procedure
    .input(Schema.toStandardSchemaV1(OrderReadyForPreparationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
