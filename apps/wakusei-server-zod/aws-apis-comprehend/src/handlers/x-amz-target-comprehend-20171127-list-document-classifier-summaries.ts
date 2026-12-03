import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDocumentClassifierSummariesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListDocumentClassifierSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifierSummaries',
    description: 'Gets a list of summaries of the document classifiers that you have created',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListDocumentClassifierSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
