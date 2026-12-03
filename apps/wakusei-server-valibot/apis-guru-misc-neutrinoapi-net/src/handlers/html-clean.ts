import { os } from '@orpc/server'
import * as v from 'valibot'

export const postHtmlClean = os
  .route({
    method: 'POST',
    path: '/html-clean',
    tags: ['WWW'],
    summary: 'HTML Clean',
    description: 'Clean and sanitize untrusted HTML',
  })
  .output(v.optional(v.file(), ''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
