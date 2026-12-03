import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      caseDocumentId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'isPreviewDocument?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(DocumentDownloadSchema).or(ExceptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
