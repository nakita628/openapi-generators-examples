import { os } from '@orpc/server'
import * as z from 'zod'

export const getBridgeDownloadFile = os
  .route({
    method: 'GET',
    path: '/bridge.download.file',
    tags: ['cart'],
    description: 'Download bridge for store',
    successDescription: 'successful operation',
  })
  .input(z.object({ whitelabel: z.stringbool().default(false).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
