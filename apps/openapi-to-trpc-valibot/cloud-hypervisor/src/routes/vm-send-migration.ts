import { initTRPC, TRPCError } from '@trpc/server'
import { SendMigrationDataSchema } from '../components'

const t = initTRPC.create()

export const vmSendMigrationRouter = t.router({
  putVmSendMigration: t.procedure.input(SendMigrationDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
