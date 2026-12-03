import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AutoMLJobNameSchema,
  AutoMLSortOrderSchema,
  CandidateNameSchema,
  CandidateSortBySchema,
  CandidateStatusSchema,
  ListCandidatesForAutoMLJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerListCandidatesForAutoMLJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
    description: 'List the candidates created for the job.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AutoMLJobName: type(AutoMLJobNameSchema).and(
        type('unknown').describe(
          "List the candidates created for the job by providing the job's name.",
        ),
      ),
      'StatusEquals?': type(CandidateStatusSchema).and(
        type('unknown').describe('List the candidates for the job and filter by status.'),
      ),
      'CandidateNameEquals?': type(CandidateNameSchema).and(
        type('unknown').describe('List the candidates for the job and filter by candidate name.'),
      ),
      'SortOrder?': type(AutoMLSortOrderSchema).and(
        type('unknown').describe(
          'The sort order for the results. The default is <code>Ascending</code>.',
        ),
      ),
      'SortBy?': type(CandidateSortBySchema).and(
        type('unknown').describe(
          'The parameter by which to sort the results. The default is <code>Descending</code>.',
        ),
      ),
    }),
  )
  .output(ListCandidatesForAutoMLJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
