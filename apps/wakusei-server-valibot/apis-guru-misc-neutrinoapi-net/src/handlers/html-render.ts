import { os } from '@orpc/server'
import * as v from 'valibot'

export const postHtmlRender = os
  .route({
    method: 'POST',
    path: '/html-render',
    tags: ['Imaging'],
    summary: 'HTML Render',
    description: 'Render HTML content to PDF, JPG or PNG',
  })
  .output(v.optional(v.file(), ''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
