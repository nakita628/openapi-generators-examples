import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocumentClassificationJobFilterSchema,
  ListDocumentClassificationJobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListDocumentClassificationJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassificationJobs',
    description: 'Gets a list of the documentation classification jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          DocumentClassificationJobFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDocumentClassificationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
