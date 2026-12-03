import { os } from '@orpc/server'
import * as v from 'valibot'
import { CaseUpdateRequestSchema, CaseUpdateSchema } from '../components'

export const putCaseUpdate = os
  .route({
    method: 'PUT',
    path: '/caseUpdate',
    tags: ['Case Update API'],
    summary: 'Add Case Update for the requested Case Id.',
    description: 'Request case updates for the specified case.',
  })
  .input(CaseUpdateRequestSchema)
  .output(CaseUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseUpdateCaseId = os
  .route({
    method: 'GET',
    path: '/caseUpdate/{caseId}',
    tags: ['Case Update API'],
    summary: 'Get Case Updates for a requested CaseId.',
    description: 'Retrieve case updates for the specified case object.',
  })
  .input(v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
