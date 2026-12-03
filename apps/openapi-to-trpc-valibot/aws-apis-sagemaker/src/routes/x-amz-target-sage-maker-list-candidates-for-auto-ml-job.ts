import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
              v.description(
                'The sort order for the results. The default is <code>Ascending</code>.',
              ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
