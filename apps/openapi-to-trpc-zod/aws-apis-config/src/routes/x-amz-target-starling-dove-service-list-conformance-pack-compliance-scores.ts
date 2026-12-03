import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConformancePackComplianceScoresFiltersSchema,
  ListConformancePackComplianceScoresResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListConformancePackComplianceScoresRouter = t.router({
  postXAmzTargetStarlingDoveServiceListConformancePackComplianceScores: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ConformancePackComplianceScoresFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the results based on the <code>ConformancePackComplianceScoresFilters</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Determines the order in which conformance pack compliance scores are sorted. Either in ascending or descending order.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse alphabetical order if you enter <code>DESCENDING</code>.</p> <p>You can sort conformance pack compliance scores by the numerical value of the compliance score by entering <code>SCORE</code> in the <code>SortBy</code> action. When compliance scores are sorted by <code>SCORE</code>, conformance packs with a compliance score of <code>INSUFFICIENT_DATA</code> will be last when sorting by ascending order and first when sorting by descending order.</p>',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  '<p>Sorts your conformance pack compliance scores in either ascending or descending order, depending on <code>SortOrder</code>.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Enter <code>SCORE</code>, to sort conformance pack compliance scores by the numerical value of the compliance score.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListConformancePackComplianceScoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
