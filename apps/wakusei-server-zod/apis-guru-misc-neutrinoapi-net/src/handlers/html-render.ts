import { os } from '@orpc/server'
import * as z from 'zod'

export const postHtmlRender = os
  .route({
    method: 'POST',
    path: '/html-render',
    tags: ['Imaging'],
    summary: 'HTML Render',
    description: 'Render HTML content to PDF, JPG or PNG',
  })
  .output(z.file().default(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
