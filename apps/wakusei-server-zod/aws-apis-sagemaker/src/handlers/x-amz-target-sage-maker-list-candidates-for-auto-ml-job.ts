import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AutoMLJobName: z.intersection(
        AutoMLJobNameSchema,
        z
          .any()
          .meta({
            description: "List the candidates created for the job by providing the job's name.",
          }),
      ),
      StatusEquals: z
        .intersection(
          CandidateStatusSchema,
          z.any().meta({ description: 'List the candidates for the job and filter by status.' }),
        )
        .exactOptional(),
      CandidateNameEquals: z
        .intersection(
          CandidateNameSchema,
          z
            .any()
            .meta({ description: 'List the candidates for the job and filter by candidate name.' }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          AutoMLSortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order for the results. The default is <code>Ascending</code>.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          CandidateSortBySchema,
          z
            .any()
            .meta({
              description:
                'The parameter by which to sort the results. The default is <code>Descending</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListCandidatesForAutoMLJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
