import { os } from '@orpc/server'
import * as z from 'zod'

export const getSdkDownloadType = os
  .route({ method: 'GET', path: '/sdk-download/{type}', tags: ['SDK'], summary: 'SDK Download' })
  .input(z.object({ type: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
