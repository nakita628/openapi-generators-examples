import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DocumentClassifierFilterSchema,
  ListDocumentClassifiersResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListDocumentClassifiers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifiers',
    description: 'Gets a list of the document classifiers that you have created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          DocumentClassifierFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDocumentClassifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
