import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmCoredumpDataSchema } from '../components'

const t = initTRPC.create()

export const vmCoredumpRouter = t.router({
  putVmCoredump: t.procedure.input(Schema.toStandardSchemaV1(VmCoredumpDataSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
