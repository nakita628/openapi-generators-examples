import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DataQualityRulesetEvaluationRunFilterSchema,
  ListDataQualityRulesetEvaluationRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            DataQualityRulesetEvaluationRunFilterSchema,
            v.pipe(v.any(), v.description('The filter criteria.')),
          ]),
        }),
      ),
    )
    .output(ListDataQualityRulesetEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
