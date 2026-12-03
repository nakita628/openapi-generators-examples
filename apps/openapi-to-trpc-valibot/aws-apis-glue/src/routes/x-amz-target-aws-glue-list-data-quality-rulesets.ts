import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DataQualityRulesetFilterCriteriaSchema,
  ListDataQualityRulesetsResponseSchema,
  TagsMapSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRulesetsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRulesets: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            DataQualityRulesetFilterCriteriaSchema,
            v.pipe(v.any(), v.description('The filter criteria. ')),
          ]),
          Tags: v.intersect([
            TagsMapSchema,
            v.pipe(v.any(), v.description('A list of key-value pair tags.')),
          ]),
        }),
      ),
    )
    .output(ListDataQualityRulesetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
