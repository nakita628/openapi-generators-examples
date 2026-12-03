import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
} from '../components'

const t = initTRPC.create()

export const BackupRouter = t.router({
  getBackup: t.procedure.output(v.array(BackupManifestDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBackupCreate: t.procedure
    .input(
      v.pipe(
        BackupOptionsDtoSchema,
        v.description('Defines the optional contents of the backup archive.'),
      ),
    )
    .output(BackupManifestDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupManifest: t.procedure
    .input(v.object({ path: v.string() }))
    .output(BackupManifestDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupRestore: t.procedure
    .input(
      v.pipe(
        BackupRestoreRequestDtoSchema,
        v.description('Defines properties used to start a restore process.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
