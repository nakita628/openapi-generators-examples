import { initTRPC, TRPCError } from '@trpc/server'
import { BackupBackupPayloadSchema } from '../components'

const t = initTRPC.create()

export const backupRouter = t.router({
  postBackup: t.procedure.input(BackupBackupPayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
