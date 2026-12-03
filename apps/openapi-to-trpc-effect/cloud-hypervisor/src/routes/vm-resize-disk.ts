import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmResizeDiskSchema } from '../components'

const t = initTRPC.create()

export const vmResizeDiskRouter = t.router({
  putVmResizeDisk: t.procedure.input(Schema.toStandardSchemaV1(VmResizeDiskSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
