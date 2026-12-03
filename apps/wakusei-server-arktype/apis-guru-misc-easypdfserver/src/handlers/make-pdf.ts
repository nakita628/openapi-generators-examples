import { os } from '@orpc/server'
import { type } from 'arktype'

export const postMakePdf = os
  .route({
    method: 'POST',
    path: '/make-pdf',
    summary: 'Generate a PDF from HTML or URL.',
    successDescription: 'Your PDF file',
  })
  .input(type({ 'html?': 'string', key: 'string', 'url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
