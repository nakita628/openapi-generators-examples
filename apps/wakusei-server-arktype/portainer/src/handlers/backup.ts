import { os } from '@orpc/server'
import { BackupBackupPayloadSchema } from '../components'

export const postBackup = os
  .route({
    method: 'POST',
    path: '/backup',
    tags: ['backup'],
    summary:
      'Creates an archive with a system data snapshot that could be used to restore the system.',
    description:
      'Creates an archive with a system data snapshot that could be used to restore the system.\n**Access policy**: admin',
    successDescription: 'Success',
  })
  .input(BackupBackupPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
