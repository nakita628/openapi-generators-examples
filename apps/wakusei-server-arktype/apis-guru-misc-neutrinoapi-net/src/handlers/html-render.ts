import { os } from '@orpc/server'
import { type } from 'arktype'

export const postHtmlRender = os
  .route({
    method: 'POST',
    path: '/html-render',
    tags: ['Imaging'],
    summary: 'HTML Render',
    description: 'Render HTML content to PDF, JPG or PNG',
  })
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
