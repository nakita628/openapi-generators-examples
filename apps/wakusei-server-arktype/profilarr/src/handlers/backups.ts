import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBackups = os
  .route({
    method: 'GET',
    path: '/backups',
    tags: ['Backups'],
    summary: 'List Backups',
    successDescription: 'List of backup files, sorted newest first',
  })
  .output(
    type(
      type({
        filename: type('string').describe('Backup archive filename'),
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('File modification time (when the backup was created)'),
        size: type('number.integer').describe('File size in bytes'),
        sizeFormatted: type('string').describe('Human-readable file size'),
      }),
    ).array(),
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
    type({
      jobId: type('number.integer').describe(
        'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
      ),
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
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupsFilename = os
  .route({
    method: 'DELETE',
    path: '/backups/{filename}',
    tags: ['Backups'],
    summary: 'Delete Backup',
    successDescription: 'Backup deleted',
  })
  .input(type({ filename: type('string') }))
  .output(type({ success: 'boolean' }))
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
    type({
      filename: type('string').describe('Stored filename (may differ from upload name)'),
      size: type('number.integer').describe('File size in bytes'),
      sizeFormatted: type('string').describe('Human-readable file size'),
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
    type({
      schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
        'How often automatic backups run',
      ),
      retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
        'Days to keep backups before cleanup deletes them',
      ),
      enabled: type('boolean').describe('Whether automatic backups are enabled'),
      includeDatabase: type('boolean').describe('Whether to include the database in backups'),
      compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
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
    type({
      'schedule?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
      'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
      'enabled?': 'boolean',
    }).describe('All fields are optional. Only provided fields are updated.'),
  )
  .output(
    type({
      schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
        'How often automatic backups run',
      ),
      retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
        'Days to keep backups before cleanup deletes them',
      ),
      enabled: type('boolean').describe('Whether automatic backups are enabled'),
      includeDatabase: type('boolean').describe('Whether to include the database in backups'),
      compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
