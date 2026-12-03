import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSdkDownloadType = os
  .route({ method: 'GET', path: '/sdk-download/{type}', tags: ['SDK'], summary: 'SDK Download' })
  .input(v.object({ type: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
