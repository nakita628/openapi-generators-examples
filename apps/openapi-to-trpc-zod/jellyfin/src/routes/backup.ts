import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
} from '../components'

const t = initTRPC.create()

export const BackupRouter = t.router({
  getBackup: t.procedure.output(z.array(BackupManifestDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBackupCreate: t.procedure
    .input(
      BackupOptionsDtoSchema.meta({
        description: 'Defines the optional contents of the backup archive.',
      }),
    )
    .output(BackupManifestDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupManifest: t.procedure
    .input(z.object({ path: z.string() }))
    .output(BackupManifestDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupRestore: t.procedure
    .input(
      BackupRestoreRequestDtoSchema.meta({
        description: 'Defines properties used to start a restore process.',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
