import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteSamplingRuleResultSchema } from '../components'

export const postDeleteSamplingRule = os
  .route({
    method: 'POST',
    path: '/DeleteSamplingRule',
    description: 'Deletes a sampling rule.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        RuleName: v.pipe(
          v.string(),
          v.description(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        RuleARN: v.pipe(
          v.string(),
          v.description(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
      }),
    ),
  )
  .output(DeleteSamplingRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
