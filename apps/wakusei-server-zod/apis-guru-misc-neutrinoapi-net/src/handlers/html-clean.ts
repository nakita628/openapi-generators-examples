import { os } from '@orpc/server'
import * as z from 'zod'

export const postHtmlClean = os
  .route({
    method: 'POST',
    path: '/html-clean',
    tags: ['WWW'],
    summary: 'HTML Clean',
    description: 'Clean and sanitize untrusted HTML',
  })
  .output(z.file().default(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
