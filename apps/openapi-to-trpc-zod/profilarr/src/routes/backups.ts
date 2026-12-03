import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .output(
      z.array(
        z.object({
          filename: z
            .string()
            .meta({
              description: 'Backup archive filename',
              examples: ['backup-2026-03-15-100005.tar.gz'],
            }),
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'File modification time (when the backup was created)' }),
          size: z.int().meta({ description: 'File size in bytes' }),
          sizeFormatted: z
            .string()
            .meta({ description: 'Human-readable file size', examples: ['12.34 MB'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackups: t.procedure
    .output(
      z.object({
        jobId: z
          .int()
          .meta({ description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsFilename: t.procedure.input(z.object({ filename: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBackupsFilename: t.procedure
    .input(z.object({ filename: z.string() }))
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupsUpload: t.procedure
    .output(
      z.object({
        filename: z.string().meta({ description: 'Stored filename (may differ from upload name)' }),
        size: z.int().meta({ description: 'File size in bytes' }),
        sizeFormatted: z.string().meta({ description: 'Human-readable file size' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsSettings: t.procedure
    .output(
      z.object({
        schedule: z
          .enum(['hourly', 'daily', 'weekly', 'monthly'])
          .meta({ description: 'How often automatic backups run' }),
        retentionDays: z
          .int()
          .min(1)
          .max(365)
          .meta({ description: 'Days to keep backups before cleanup deletes them' }),
        enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
        includeDatabase: z
          .boolean()
          .meta({ description: 'Whether to include the database in backups' }),
        compressionEnabled: z
          .boolean()
          .meta({ description: 'Whether backup compression is enabled' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBackupsSettings: t.procedure
    .input(
      z
        .object({
          schedule: z.enum(['hourly', 'daily', 'weekly', 'monthly']).exactOptional(),
          retentionDays: z.int().min(1).max(365).exactOptional(),
          enabled: z.boolean().exactOptional(),
        })
        .meta({ description: 'All fields are optional. Only provided fields are updated.' }),
    )
    .output(
      z.object({
        schedule: z
          .enum(['hourly', 'daily', 'weekly', 'monthly'])
          .meta({ description: 'How often automatic backups run' }),
        retentionDays: z
          .int()
          .min(1)
          .max(365)
          .meta({ description: 'Days to keep backups before cleanup deletes them' }),
        enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
        includeDatabase: z
          .boolean()
          .meta({ description: 'Whether to include the database in backups' }),
        compressionEnabled: z
          .boolean()
          .meta({ description: 'Whether backup compression is enabled' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
