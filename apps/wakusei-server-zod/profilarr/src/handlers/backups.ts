import { os } from '@orpc/server'
import * as z from 'zod'

export const getBackups = os
  .route({
    method: 'GET',
    path: '/backups',
    tags: ['Backups'],
    summary: 'List Backups',
    successDescription: 'List of backup files, sorted newest first',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackups = os
  .route({
    method: 'POST',
    path: '/backups',
    tags: ['Backups'],
    summary: 'Create Backup',
    description:
      'Async. Enqueues a `backup.create` job and returns 202 with the job ID.\nPoll `GET /api/v1/jobs/{jobId}` for completion. The backup includes a\nsanitized database copy with all secrets stripped.\n',
    successStatus: 202,
    successDescription: 'Backup job enqueued',
  })
  .output(
    z.object({
      jobId: z
        .int()
        .meta({ description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupsFilename = os
  .route({
    method: 'GET',
    path: '/backups/{filename}',
    tags: ['Backups'],
    summary: 'Download Backup',
    description:
      'Download a backup archive. The local file on disk is full-fidelity, but\nthe downloaded copy is sanitized on the fly so it is safer to share.\nThe following are removed from the downloaded archive:\n\n- Arr instances (URLs, API keys, sync configs, drift state, rename and\n  cleanup history)\n- Notification services (webhook URLs, tokens, history)\n- User accounts and active sessions\n- Personal access tokens for linked databases\n- AI and TMDB API keys\n\nThe local archive on the server is not modified. Restoring the\ndownloaded file on a different host will require re-adding the removed\nitems.\n',
    successDescription: 'Sanitized backup file download',
  })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupsFilename = os
  .route({
    method: 'DELETE',
    path: '/backups/{filename}',
    tags: ['Backups'],
    summary: 'Delete Backup',
    successDescription: 'Backup deleted',
  })
  .input(z.object({ filename: z.string() }))
  .output(z.object({ success: z.boolean().meta({ examples: [true] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupsUpload = os
  .route({
    method: 'POST',
    path: '/backups/upload',
    tags: ['Backups'],
    summary: 'Upload Backup',
    description:
      'Only `.tar.gz` files, max 1GB. Archive contents are scanned for path\ntraversal entries (zip slip protection). Files without a `backup-` prefix\nare renamed to `backup-uploaded-{timestamp}.tar.gz`. Duplicates rejected.\n',
    successStatus: 201,
    successDescription: 'Backup uploaded',
  })
  .output(
    z.object({
      filename: z.string().meta({ description: 'Stored filename (may differ from upload name)' }),
      size: z.int().meta({ description: 'File size in bytes' }),
      sizeFormatted: z.string().meta({ description: 'Human-readable file size' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupsSettings = os
  .route({
    method: 'GET',
    path: '/backups/settings',
    tags: ['Backups'],
    summary: 'Get Backup Settings',
    successDescription: 'Current backup settings',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBackupsSettings = os
  .route({
    method: 'PATCH',
    path: '/backups/settings',
    tags: ['Backups'],
    summary: 'Update Backup Settings',
    description:
      'Partial update. After saving, backup jobs are rescheduled to match the\nnew settings.\n',
    successDescription: 'Updated backup settings',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
