import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttemptedDeliveryCreatedSchema } from '../components'

const t = initTRPC.create()

export const deliveryFailedRouter = t.router({
  putDeliveryFailed: t.procedure
    .input(Schema.toStandardSchemaV1(AttemptedDeliveryCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
