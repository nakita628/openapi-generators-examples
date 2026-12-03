import { os } from '@orpc/server'
import * as z from 'zod'

export const postMakePdf = os
  .route({
    method: 'POST',
    path: '/make-pdf',
    summary: 'Generate a PDF from HTML or URL.',
    successDescription: 'Your PDF file',
  })
  .input(
    z.object({
      html: z.string().exactOptional(),
      key: z.string(),
      url: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
