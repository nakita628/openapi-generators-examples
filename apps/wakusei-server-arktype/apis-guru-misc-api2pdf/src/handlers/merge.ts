import { os } from '@orpc/server'
import { ApiResponseSuccessSchema, MergeRequestSchema } from '../components'

export const postMerge = os
  .route({
    method: 'POST',
    path: '/merge',
    tags: ['Merge / Combine Pdfs'],
    summary: 'Merge multiple PDFs together',
    description:
      'Merge two or more PDFs together on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
    successDescription: 'A JSON object containing the url to the PDF and other meta data',
  })
  .input(MergeRequestSchema)
  .output(ApiResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
