import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ caseId: z.string().length(18) }))
  .output(CaseUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
