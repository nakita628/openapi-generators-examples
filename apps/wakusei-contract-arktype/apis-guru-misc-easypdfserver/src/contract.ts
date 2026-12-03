import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postMakePdf: oc
    .route({
      method: 'POST',
      path: '/make-pdf',
      summary: 'Generate a PDF from HTML or URL.',
      successDescription: 'Your PDF file',
    })
    .input(type({ 'html?': 'string', key: 'string', 'url?': 'string' })),
}
