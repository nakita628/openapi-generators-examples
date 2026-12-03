import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DriverStatusSchema } from '../components'

const t = initTRPC.create()

export const driverHasDeliveredOrderRouter = t.router({
  putDriverHasDeliveredOrder: t.procedure
    .input(Schema.toStandardSchemaV1(DriverStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
