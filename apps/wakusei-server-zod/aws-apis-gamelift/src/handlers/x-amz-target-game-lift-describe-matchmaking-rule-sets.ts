import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMatchmakingRuleSetsOutputSchema,
  MatchmakingRuleSetNameListSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeMatchmakingRuleSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets',
    description:
      '<p>Retrieves the details for FlexMatch matchmaking rule sets. You can request all existing rule sets for the Region, or provide a list of one or more rule set names. When requesting multiple items, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a rule set is returned for each requested name. </p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
