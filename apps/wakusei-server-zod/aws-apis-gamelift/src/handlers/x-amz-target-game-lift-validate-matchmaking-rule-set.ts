import { os } from '@orpc/server'
import {
  ValidateMatchmakingRuleSetInputSchema,
  ValidateMatchmakingRuleSetOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftValidateMatchmakingRuleSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet',
    description:
      '<p>Validates the syntax of a matchmaking rule or rule set. This operation checks that the rule set is using syntactically correct JSON and that it conforms to allowed property expressions. To validate syntax, provide a rule set JSON string.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(ValidateMatchmakingRuleSetInputSchema)
  .output(ValidateMatchmakingRuleSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
