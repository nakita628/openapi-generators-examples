import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreConfigSchema } from '../components'

const t = initTRPC.create()

export const vmRestoreRouter = t.router({
  putVmRestore: t.procedure.input(Schema.toStandardSchemaV1(RestoreConfigSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
