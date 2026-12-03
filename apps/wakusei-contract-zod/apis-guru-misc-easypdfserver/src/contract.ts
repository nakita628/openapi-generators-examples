import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postMakePdf: oc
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
    ),
}
