import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteSamplingRuleResultSchema } from '../components'

export const postDeleteSamplingRule = os
  .route({
    method: 'POST',
    path: '/DeleteSamplingRule',
    description: 'Deletes a sampling rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      'RuleName?': type('string').describe(
        'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
      'RuleARN?': type('string').describe(
        'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
    }),
  )
  .output(DeleteSamplingRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
