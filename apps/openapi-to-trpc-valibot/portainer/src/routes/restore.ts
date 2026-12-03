import { initTRPC, TRPCError } from '@trpc/server'
import { BackupRestorePayloadSchema } from '../components'

const t = initTRPC.create()

export const restoreRouter = t.router({
  postRestore: t.procedure.input(BackupRestorePayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
