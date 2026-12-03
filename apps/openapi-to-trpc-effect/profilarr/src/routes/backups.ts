import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            filename: Schema.String.annotate({
              description: 'Backup archive filename',
              jsonSchemaExamples: ['backup-2026-03-15-100005.tar.gz'],
            }),
            created: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'File modification time (when the backup was created)' }),
            size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'File size in bytes',
            }),
            sizeFormatted: Schema.String.annotate({
              description: 'Human-readable file size',
              jsonSchemaExamples: ['12.34 MB'],
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupsFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupsUpload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String.annotate({
            description: 'Stored filename (may differ from upload name)',
          }),
          size: Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes' }),
          sizeFormatted: Schema.String.annotate({ description: 'Human-readable file size' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
            description: 'How often automatic backups run',
          }),
          retentionDays: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(365),
          ).annotate({ description: 'Days to keep backups before cleanup deletes them' }),
          enabled: Schema.Boolean.annotate({
            description: 'Whether automatic backups are enabled',
          }),
          includeDatabase: Schema.Boolean.annotate({
            description: 'Whether to include the database in backups',
          }),
          compressionEnabled: Schema.Boolean.annotate({
            description: 'Whether backup compression is enabled',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBackupsSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.optionalKey(Schema.Literals(['hourly', 'daily', 'weekly', 'monthly'])),
          retentionDays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(365),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
        }).annotate({ description: 'All fields are optional. Only provided fields are updated.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
            description: 'How often automatic backups run',
          }),
          retentionDays: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(365),
          ).annotate({ description: 'Days to keep backups before cleanup deletes them' }),
          enabled: Schema.Boolean.annotate({
            description: 'Whether automatic backups are enabled',
          }),
          includeDatabase: Schema.Boolean.annotate({
            description: 'Whether to include the database in backups',
          }),
          compressionEnabled: Schema.Boolean.annotate({
            description: 'Whether backup compression is enabled',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
