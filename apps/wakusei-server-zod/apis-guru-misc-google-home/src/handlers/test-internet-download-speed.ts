import { os } from '@orpc/server'
import { Example16Schema, TestInternetDownloadSpeedRequestSchema } from '../components'

export const postTestInternetDownloadSpeed = os
  .route({
    method: 'POST',
    path: '/test_internet_download_speed',
    tags: ['Device Info'],
    summary: 'Test Internet Download Speed',
    description:
      '**Update:** This seems to have been removed. Returns 404 Not Found.\n\nThis endpoint tests internet download speed. Any sample file URL can be provided.',
  })
  .input(TestInternetDownloadSpeedRequestSchema)
  .output(Example16Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
