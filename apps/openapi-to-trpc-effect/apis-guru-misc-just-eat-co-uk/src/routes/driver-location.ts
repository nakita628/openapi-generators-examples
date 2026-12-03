import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DriverLocationSchema } from '../components'

const t = initTRPC.create()

export const driverLocationRouter = t.router({
  putDriverLocation: t.procedure
    .input(Schema.toStandardSchemaV1(DriverLocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
