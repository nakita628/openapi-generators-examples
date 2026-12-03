import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BackupBackupPayloadSchema } from '../components'

const t = initTRPC.create()

export const backupRouter = t.router({
  postBackup: t.procedure
    .input(Schema.toStandardSchemaV1(BackupBackupPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
