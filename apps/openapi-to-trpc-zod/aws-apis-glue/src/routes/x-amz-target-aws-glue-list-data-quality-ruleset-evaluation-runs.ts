import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataQualityRulesetEvaluationRunFilterSchema,
  ListDataQualityRulesetEvaluationRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityRulesetEvaluationRunFilterSchema,
            z.any().meta({ description: 'The filter criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityRulesetEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
