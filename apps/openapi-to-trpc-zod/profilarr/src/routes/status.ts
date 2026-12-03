import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      z.object({
        version: z.string().meta({ description: 'Application version' }),
        uptime: z.int().meta({ description: 'Server uptime in seconds' }),
        timezone: z
          .string()
          .meta({ description: 'Server timezone (IANA, e.g. "America/New_York")' }),
        databases: z.array(
          z.object({
            id: z.int().meta({ description: 'Database instance ID' }),
            name: z.string().meta({ description: 'Display name' }),
            enabled: z.boolean().meta({ description: 'Whether the database is active' }),
            lastSyncedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Last successful sync check timestamp' }),
            syncStrategy: z.enum(['manual', 'auto']).meta({ description: 'Sync strategy' }),
            counts: z.object({
              customFormats: z.int().meta({ description: 'Number of custom formats' }),
              qualityProfiles: z.int().meta({ description: 'Number of quality profiles' }),
              regularExpressions: z.int().meta({ description: 'Number of regular expressions' }),
              delayProfiles: z.int().meta({ description: 'Number of delay profiles' }),
            }),
          }),
        ),
        arrs: z.array(
          z.object({
            id: z.int().meta({ description: 'Arr instance ID' }),
            name: z.string().meta({ description: 'Display name' }),
            type: z.enum(['radarr', 'sonarr']).meta({ description: 'Arr application type' }),
            enabled: z.boolean().meta({ description: 'Whether the instance is active' }),
            sync: z.object({
              qualityProfiles: z.object({
                count: z.int().meta({ description: 'Number of synced quality profiles' }),
                status: z
                  .string()
                  .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
                lastSyncedAt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'Last successful sync timestamp' }),
              }),
              delayProfiles: z.object({
                configured: z
                  .boolean()
                  .meta({ description: 'Whether this sync section has been configured' }),
                status: z
                  .string()
                  .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
                lastSyncedAt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'Last successful sync timestamp' }),
              }),
              mediaManagement: z.object({
                configured: z
                  .boolean()
                  .meta({ description: 'Whether this sync section has been configured' }),
                status: z
                  .string()
                  .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
                lastSyncedAt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'Last successful sync timestamp' }),
              }),
            }),
            drift: z
              .xor([
                z.object({
                  lastCheckedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When drift was last checked' }),
                  drifted: z.boolean().meta({ description: 'Whether any section has drifted' }),
                  details: z.object({
                    qualityProfiles: z
                      .int()
                      .meta({ description: 'Number of drifted quality profiles' }),
                    delayProfiles: z
                      .int()
                      .meta({ description: 'Number of drifted delay profiles' }),
                    mediaManagement: z
                      .int()
                      .meta({ description: 'Number of drifted media management configs' }),
                  }),
                }),
                z.null(),
              ])
              .meta({ description: 'Drift detection result (null until implemented)' }),
          }),
        ),
        jobs: z.object({
          active: z.int().meta({ description: 'Number of currently running jobs' }),
          queued: z.int().meta({ description: 'Number of queued jobs' }),
          nextRunAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Earliest scheduled job run time' }),
        }),
        backups: z.object({
          enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
          lastBackupAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Timestamp of last backup' }),
        }),
        announcements: z.object({
          unread: z
            .int()
            .meta({
              description:
                "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
            }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
