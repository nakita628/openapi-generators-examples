import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutoMLJobNameSchema,
  AutoMLSortOrderSchema,
  CandidateNameSchema,
  CandidateSortBySchema,
  CandidateStatusSchema,
  ListCandidatesForAutoMLJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCandidatesForAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerListCandidatesForAutoMLJob: t.procedure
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
              .meta({
                description: 'List the candidates for the job and filter by candidate name.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            AutoMLSortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
