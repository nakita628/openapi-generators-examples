import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
} from '../components'

const t = initTRPC.create()

export const BackupRouter = t.router({
  getBackup: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BackupManifestDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BackupOptionsDtoSchema.annotate({
          description: 'Defines the optional contents of the backup archive.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackupManifestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupManifest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(BackupManifestDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BackupRestoreRequestDtoSchema.annotate({
          description: 'Defines properties used to start a restore process.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
