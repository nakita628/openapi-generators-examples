import { os } from '@orpc/server'
import * as z from 'zod'
import { BackupIdSchema } from '../components'

export const getBackups = os
  .route({
    method: 'GET',
    path: '/backups',
    tags: ['Backups'],
    summary: 'Get all backups',
    description:
      'Retrieve a list of all backups for the authenticated user, including their status and metadata.',
    successDescription: 'A list of all backups.',
  })
  .output(
    z.object({
      backups: z.array(
        z.object({
          id: z.string(),
          userId: z.string(),
          assetId: z.string().nullable(),
          createdAt: z.iso.datetime({ offset: true }),
          size: z.number(),
          bookmarkCount: z.number(),
          status: z.enum(['pending', 'success', 'failure']),
          errorMessage: z.string().nullable().exactOptional(),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackups = os
  .route({
    method: 'POST',
    path: '/backups',
    tags: ['Backups'],
    summary: 'Trigger a new backup',
    description:
      'Trigger a new full account backup. The backup is created asynchronously — use GET /backups/{backupId} to check its status.',
    successStatus: 201,
    successDescription:
      "Backup creation was triggered. The backup object is returned with a 'pending' status.",
  })
  .output(
    z.object({
      id: z.string(),
      userId: z.string(),
      assetId: z.string().nullable(),
      createdAt: z.iso.datetime({ offset: true }),
      size: z.number(),
      bookmarkCount: z.number(),
      status: z.enum(['pending', 'success', 'failure']),
      errorMessage: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupsBackupId = os
  .route({
    method: 'GET',
    path: '/backups/{backupId}',
    tags: ['Backups'],
    summary: 'Get a single backup',
    description:
      'Retrieve metadata for a single backup, including its current status (pending, success, or failure).',
    successDescription: 'The requested backup.',
  })
  .input(z.object({ backupId: BackupIdSchema }))
  .output(
    z.object({
      id: z.string(),
      userId: z.string(),
      assetId: z.string().nullable(),
      createdAt: z.iso.datetime({ offset: true }),
      size: z.number(),
      bookmarkCount: z.number(),
      status: z.enum(['pending', 'success', 'failure']),
      errorMessage: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupsBackupId = os
  .route({
    method: 'DELETE',
    path: '/backups/{backupId}',
    tags: ['Backups'],
    summary: 'Delete a backup',
    description: 'Permanently delete a backup and its associated archive file.',
    successStatus: 204,
    successDescription: 'No content — the backup was deleted successfully.',
  })
  .input(z.object({ backupId: BackupIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupsBackupIdDownload = os
  .route({
    method: 'GET',
    path: '/backups/{backupId}/download',
    tags: ['Backups'],
    summary: 'Download a backup',
    description:
      "Download a completed backup as a zip archive. The backup must have a 'success' status.",
    successDescription: 'The backup file as a zip archive.',
  })
  .input(z.object({ backupId: BackupIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
