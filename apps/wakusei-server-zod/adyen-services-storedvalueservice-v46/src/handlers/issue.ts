import { os } from '@orpc/server'
import { StoredValueIssueRequestSchema, StoredValueIssueResponseSchema } from '../components'

export const postIssue = os
  .route({
    method: 'POST',
    path: '/issue',
    tags: ['General'],
    summary: 'Issues a new card.',
    description: 'Issues a new card of the given payment method.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(StoredValueIssueRequestSchema)
  .output(StoredValueIssueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
