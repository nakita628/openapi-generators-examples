import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderReadyForPreparationSchema } from '../components'

const t = initTRPC.create()

export const orderReadyForPreparationSyncRouter = t.router({
  postOrderReadyForPreparationSync: t.procedure
    .input(Schema.toStandardSchemaV1(OrderReadyForPreparationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
