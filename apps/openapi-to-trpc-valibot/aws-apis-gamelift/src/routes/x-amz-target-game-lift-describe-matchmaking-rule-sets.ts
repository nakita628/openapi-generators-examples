import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeMatchmakingRuleSetsOutputSchema,
  MatchmakingRuleSetNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeMatchmakingRuleSetsRouter = t.router({
  postXAmzTargetGameLiftDescribeMatchmakingRuleSets: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          Names: v.intersect([
            MatchmakingRuleSetNameListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeMatchmakingRuleSetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
