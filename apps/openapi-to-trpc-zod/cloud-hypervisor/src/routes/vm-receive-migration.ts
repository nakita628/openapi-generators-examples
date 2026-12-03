import { initTRPC, TRPCError } from '@trpc/server'
import { ReceiveMigrationDataSchema } from '../components'

const t = initTRPC.create()

export const vmReceiveMigrationRouter = t.router({
  putVmReceiveMigration: t.procedure.input(ReceiveMigrationDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
