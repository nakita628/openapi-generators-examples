import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataQualityRulesetFilterCriteriaSchema,
  ListDataQualityRulesetsResponseSchema,
  TagsMapSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRulesetsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRulesets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityRulesetFilterCriteriaSchema,
            z.any().meta({ description: 'The filter criteria. ' }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'A list of key-value pair tags.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityRulesetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
