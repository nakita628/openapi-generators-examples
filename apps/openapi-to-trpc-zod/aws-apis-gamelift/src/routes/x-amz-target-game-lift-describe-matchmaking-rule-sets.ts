import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMatchmakingRuleSetsOutputSchema,
  MatchmakingRuleSetNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeMatchmakingRuleSetsRouter = t.router({
  postXAmzTargetGameLiftDescribeMatchmakingRuleSets: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Names: z
          .intersection(
            MatchmakingRuleSetNameListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMatchmakingRuleSetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
