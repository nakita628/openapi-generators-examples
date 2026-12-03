import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmResizeZoneSchema } from '../components'

const t = initTRPC.create()

export const vmResizeZoneRouter = t.router({
  putVmResizeZone: t.procedure.input(Schema.toStandardSchemaV1(VmResizeZoneSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
