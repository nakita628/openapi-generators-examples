import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      caseDocumentId: v.pipe(v.string(), v.codePoints(18)),
      isPreviewDocument: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.union([DocumentDownloadSchema, ExceptionSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
