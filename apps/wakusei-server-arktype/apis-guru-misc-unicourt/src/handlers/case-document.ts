import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      caseDocumentId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
  .output(CaseDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
