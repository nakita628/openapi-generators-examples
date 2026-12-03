import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
} from '../components'

export const getBackup = os
  .route({
    method: 'GET',
    path: '/Backup',
    tags: ['Backup'],
    summary: 'Gets a list of all currently present backups in the backup directory.',
    successDescription: 'Backups available.',
  })
  .output(type(BackupManifestDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupCreate = os
  .route({
    method: 'POST',
    path: '/Backup/Create',
    tags: ['Backup'],
    summary: 'Creates a new Backup.',
    successDescription: 'Backup created.',
  })
  .input(BackupOptionsDtoSchema.describe('Defines the optional contents of the backup archive.'))
  .output(BackupManifestDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupManifest = os
  .route({
    method: 'GET',
    path: '/Backup/Manifest',
    tags: ['Backup'],
    summary: 'Gets the descriptor from an existing archive is present.',
    successDescription: 'Backup archive manifest.',
  })
  .input(type({ path: type('string') }))
  .output(BackupManifestDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupRestore = os
  .route({
    method: 'POST',
    path: '/Backup/Restore',
    tags: ['Backup'],
    summary: 'Restores to a backup by restarting the server and applying the backup.',
    successStatus: 204,
    successDescription: 'Backup restore started.',
  })
  .input(
    BackupRestoreRequestDtoSchema.describe('Defines properties used to start a restore process.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
