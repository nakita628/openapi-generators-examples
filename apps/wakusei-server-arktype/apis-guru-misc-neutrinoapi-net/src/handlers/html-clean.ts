import { os } from '@orpc/server'
import { type } from 'arktype'

export const postHtmlClean = os
  .route({
    method: 'POST',
    path: '/html-clean',
    tags: ['WWW'],
    summary: 'HTML Clean',
    description: 'Clean and sanitize untrusted HTML',
  })
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
