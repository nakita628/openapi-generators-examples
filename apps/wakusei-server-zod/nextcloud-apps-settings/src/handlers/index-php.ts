import { os } from '@orpc/server'

export const getIndexPhpSettingsAdminLogDownload = os
  .route({
    method: 'GET',
    path: '/index.php/settings/admin/log/download',
    tags: ['log_settings'],
    summary: 'download logfile',
    description: 'This endpoint requires admin access',
    successDescription: 'Logfile returned',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
