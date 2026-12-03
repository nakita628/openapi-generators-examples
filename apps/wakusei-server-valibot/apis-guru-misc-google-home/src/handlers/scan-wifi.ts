import { os } from '@orpc/server'

export const postScanWifi = os
  .route({
    method: 'POST',
    path: '/scan_wifi',
    tags: ['Wifi'],
    summary: 'Scan for Networks',
    description:
      'This initiates scanning for Wi-Fi networks.\n\nThe results can be obtained with `/setup/scan_results` after triggering the scan with this request.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
