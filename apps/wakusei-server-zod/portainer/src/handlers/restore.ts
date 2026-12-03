import { os } from '@orpc/server'
import { BackupRestorePayloadSchema } from '../components'

export const postRestore = os
  .route({
    method: 'POST',
    path: '/restore',
    tags: ['backup'],
    summary: 'Triggers a system restore using provided backup file',
    description:
      'Triggers a system restore using provided backup file\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)',
    successDescription: 'Success',
  })
  .input(BackupRestorePayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
