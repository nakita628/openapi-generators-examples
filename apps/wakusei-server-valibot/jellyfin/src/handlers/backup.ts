import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(BackupManifestDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupCreate = os
  .route({
    method: 'POST',
    path: '/Backup/Create',
    tags: ['Backup'],
    summary: 'Creates a new Backup.',
    successDescription: 'Backup created.',
  })
  .input(
    v.pipe(
      BackupOptionsDtoSchema,
      v.description('Defines the optional contents of the backup archive.'),
    ),
  )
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
  .input(v.object({ path: v.string() }))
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
    v.pipe(
      BackupRestoreRequestDtoSchema,
      v.description('Defines properties used to start a restore process.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
