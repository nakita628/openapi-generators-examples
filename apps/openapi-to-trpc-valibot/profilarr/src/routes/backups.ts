import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .output(
      v.array(
        v.object({
          filename: v.pipe(
            v.string(),
            v.description('Backup archive filename'),
            v.metadata({ examples: ['backup-2026-03-15-100005.tar.gz'] }),
          ),
          created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('File modification time (when the backup was created)'),
          ),
          size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
          sizeFormatted: v.pipe(
            v.string(),
            v.description('Human-readable file size'),
            v.metadata({ examples: ['12.34 MB'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackups: t.procedure
    .output(
      v.object({
        jobId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsFilename: t.procedure.input(v.object({ filename: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBackupsFilename: t.procedure
    .input(v.object({ filename: v.string() }))
    .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupsUpload: t.procedure
    .output(
      v.object({
        filename: v.pipe(
          v.string(),
          v.description('Stored filename (may differ from upload name)'),
        ),
        size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
        sizeFormatted: v.pipe(v.string(), v.description('Human-readable file size')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsSettings: t.procedure
    .output(
      v.object({
        schedule: v.pipe(
          v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
          v.description('How often automatic backups run'),
        ),
        retentionDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
          v.description('Days to keep backups before cleanup deletes them'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
        includeDatabase: v.pipe(
          v.boolean(),
          v.description('Whether to include the database in backups'),
        ),
        compressionEnabled: v.pipe(
          v.boolean(),
          v.description('Whether backup compression is enabled'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBackupsSettings: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            schedule: v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
            retentionDays: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
            enabled: v.boolean(),
          }),
        ),
        v.description('All fields are optional. Only provided fields are updated.'),
      ),
    )
    .output(
      v.object({
        schedule: v.pipe(
          v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
          v.description('How often automatic backups run'),
        ),
        retentionDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
          v.description('Days to keep backups before cleanup deletes them'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
        includeDatabase: v.pipe(
          v.boolean(),
          v.description('Whether to include the database in backups'),
        ),
        compressionEnabled: v.pipe(
          v.boolean(),
          v.description('Whether backup compression is enabled'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
