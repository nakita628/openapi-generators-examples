import { os } from '@orpc/server'
import * as v from 'valibot'
import { CaseDocumentSchema } from '../components'

export const getCaseDocumentCaseDocumentId = os
  .route({
    method: 'GET',
    path: '/caseDocument/{caseDocumentId}',
    tags: ['Case Documents API'],
    summary: 'Gets details for a requested Document ID.',
    description: 'Gets details for a requested Document ID.',
    successDescription: 'The request is recieved.',
  })
  .input(
    v.object({
      caseDocumentId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['CDOCag3e5eba43b870'] }),
      ),
    }),
  )
  .output(CaseDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
