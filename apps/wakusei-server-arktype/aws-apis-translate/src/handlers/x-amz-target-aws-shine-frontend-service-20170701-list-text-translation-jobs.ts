import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTextTranslationJobsResponseSchema,
  TextTranslationJobFilterSchema,
} from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
    description: 'Gets a list of the batch translation jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(TextTranslationJobFilterSchema).and(
        type('unknown').describe(
          'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
        ),
      ),
    }),
  )
  .output(ListTextTranslationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
