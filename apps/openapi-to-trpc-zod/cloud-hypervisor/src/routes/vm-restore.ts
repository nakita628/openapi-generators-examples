import { initTRPC, TRPCError } from '@trpc/server'
import { RestoreConfigSchema } from '../components'

const t = initTRPC.create()

export const vmRestoreRouter = t.router({
  putVmRestore: t.procedure.input(RestoreConfigSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
