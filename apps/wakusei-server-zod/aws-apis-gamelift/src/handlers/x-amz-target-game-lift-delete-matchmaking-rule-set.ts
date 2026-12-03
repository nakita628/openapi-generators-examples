import { os } from '@orpc/server'
import {
  DeleteMatchmakingRuleSetInputSchema,
  DeleteMatchmakingRuleSetOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDeleteMatchmakingRuleSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
    description:
      '<p>Deletes an existing matchmaking rule set. To delete the rule set, provide the rule set name. Rule sets cannot be deleted if they are currently being used by a matchmaking configuration. </p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DeleteMatchmakingRuleSetInputSchema)
  .output(DeleteMatchmakingRuleSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
