import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AutoMLJobName: v.intersect([
        AutoMLJobNameSchema,
        v.pipe(
          v.any(),
          v.description("List the candidates created for the job by providing the job's name."),
        ),
      ]),
      StatusEquals: v.optional(
        v.intersect([
          CandidateStatusSchema,
          v.pipe(v.any(), v.description('List the candidates for the job and filter by status.')),
        ]),
      ),
      CandidateNameEquals: v.optional(
        v.intersect([
          CandidateNameSchema,
          v.pipe(
            v.any(),
            v.description('List the candidates for the job and filter by candidate name.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          AutoMLSortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for the results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          CandidateSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameter by which to sort the results. The default is <code>Descending</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListCandidatesForAutoMLJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
