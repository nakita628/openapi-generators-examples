import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            ConformancePackComplianceScoresFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the results based on the <code>ConformancePackComplianceScoresFilters</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Determines the order in which conformance pack compliance scores are sorted. Either in ascending or descending order.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse alphabetical order if you enter <code>DESCENDING</code>.</p> <p>You can sort conformance pack compliance scores by the numerical value of the compliance score by entering <code>SCORE</code> in the <code>SortBy</code> action. When compliance scores are sorted by <code>SCORE</code>, conformance packs with a compliance score of <code>INSUFFICIENT_DATA</code> will be last when sorting by ascending order and first when sorting by descending order.</p>',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortBySchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Sorts your conformance pack compliance scores in either ascending or descending order, depending on <code>SortOrder</code>.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Enter <code>SCORE</code>, to sort conformance pack compliance scores by the numerical value of the compliance score.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListConformancePackComplianceScoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
