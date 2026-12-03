import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          DocumentClassifierFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDocumentClassifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
