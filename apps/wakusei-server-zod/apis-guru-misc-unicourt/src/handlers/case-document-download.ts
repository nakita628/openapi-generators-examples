import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentDownloadSchema, ExceptionSchema } from '../components'

export const getCaseDocumentDownloadCaseDocumentId = os
  .route({
    method: 'GET',
    path: '/caseDocumentDownload/{caseDocumentId}',
    tags: ['Case Documents API'],
    summary: 'Gets downloadable URL for a requested Document ID.',
    description: 'Gets downloadable URL for a requested Document ID.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseDocumentId: z.string().length(18),
      isPreviewDocument: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.xor([DocumentDownloadSchema, ExceptionSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
