import { os } from '@orpc/server'
import * as z from 'zod'

export const getBinListDownload = os
  .route({
    method: 'GET',
    path: '/bin-list-download',
    tags: ['E-commerce'],
    summary: 'BIN List Download',
    description: 'Download our entire BIN database for direct use on your own systems',
  })
  .input(
    z.object({
      'include-iso3': z.stringbool().default(false).exactOptional(),
      'include-8digit': z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.file().default(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
