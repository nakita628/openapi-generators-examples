import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConformancePackComplianceScoresFiltersSchema,
  ListConformancePackComplianceScoresResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceListConformancePackComplianceScores = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores',
    description:
      '<p>Returns a list of conformance pack compliance scores. A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs.</p> <note> <p>Conformance packs with no evaluation results will have a compliance score of <code>INSUFFICIENT_DATA</code>.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
