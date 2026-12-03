import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSdkDownloadType = os
  .route({ method: 'GET', path: '/sdk-download/{type}', tags: ['SDK'], summary: 'SDK Download' })
  .input(type({ type: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
