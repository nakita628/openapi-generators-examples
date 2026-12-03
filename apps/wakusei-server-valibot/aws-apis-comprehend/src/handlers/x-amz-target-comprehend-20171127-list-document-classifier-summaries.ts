import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDocumentClassifierSummariesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListDocumentClassifierSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifierSummaries',
    description: 'Gets a list of summaries of the document classifiers that you have created',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListDocumentClassifierSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
