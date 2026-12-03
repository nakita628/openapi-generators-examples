import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postMakePdf: oc
    .route({
      method: 'POST',
      path: '/make-pdf',
      summary: 'Generate a PDF from HTML or URL.',
      successDescription: 'Your PDF file',
    })
    .input(
      v.object({ html: v.optional(v.string()), key: v.string(), url: v.optional(v.string()) }),
    ),
}
