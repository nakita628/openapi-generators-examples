import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectorderListSchema } from '../components'

const t = initTRPC.create()

export const orderRequiresDeliveryAcceptanceRouter = t.router({
  putOrderRequiresDeliveryAcceptance: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorderListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
