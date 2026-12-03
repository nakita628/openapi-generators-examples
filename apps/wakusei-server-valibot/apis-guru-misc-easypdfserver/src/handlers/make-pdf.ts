import { os } from '@orpc/server'
import * as v from 'valibot'

export const postMakePdf = os
  .route({
    method: 'POST',
    path: '/make-pdf',
    summary: 'Generate a PDF from HTML or URL.',
    successDescription: 'Your PDF file',
  })
  .input(v.object({ html: v.optional(v.string()), key: v.string(), url: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
