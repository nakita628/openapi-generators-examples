import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmConfigSchema } from '../components'

const t = initTRPC.create()

export const vmCreateRouter = t.router({
  putVmCreate: t.procedure.input(Schema.toStandardSchemaV1(VmConfigSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
