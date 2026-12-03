import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      backups: type(
        type({
          id: 'string',
          userId: 'string',
          assetId: 'string | null',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          size: 'number',
          bookmarkCount: 'number',
          status: "'pending' | 'success' | 'failure'",
          'errorMessage?': 'string | null',
        }),
      ).array(),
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
    type({
      id: 'string',
      userId: 'string',
      assetId: 'string | null',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      size: 'number',
      bookmarkCount: 'number',
      status: "'pending' | 'success' | 'failure'",
      'errorMessage?': 'string | null',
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
  .input(type({ backupId: BackupIdSchema }))
  .output(
    type({
      id: 'string',
      userId: 'string',
      assetId: 'string | null',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      size: 'number',
      bookmarkCount: 'number',
      status: "'pending' | 'success' | 'failure'",
      'errorMessage?': 'string | null',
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
  .input(type({ backupId: BackupIdSchema }))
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
  .input(type({ backupId: BackupIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
