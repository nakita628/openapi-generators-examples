import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BackupIdSchema } from '../components'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backups: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              userId: Schema.String,
              assetId: Schema.NullOr(Schema.String),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              size: Schema.Number,
              bookmarkCount: Schema.Number,
              status: Schema.Literals(['pending', 'success', 'failure']),
              errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userId: Schema.String,
          assetId: Schema.NullOr(Schema.String),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          size: Schema.Number,
          bookmarkCount: Schema.Number,
          status: Schema.Literals(['pending', 'success', 'failure']),
          errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ backupId: BackupIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userId: Schema.String,
          assetId: Schema.NullOr(Schema.String),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          size: Schema.Number,
          bookmarkCount: Schema.Number,
          status: Schema.Literals(['pending', 'success', 'failure']),
          errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupsBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ backupId: BackupIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsBackupIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ backupId: BackupIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
