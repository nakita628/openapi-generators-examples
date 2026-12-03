import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteSamplingRuleResultSchema } from '../components'

export const postDeleteSamplingRule = os
  .route({
    method: 'POST',
    path: '/DeleteSamplingRule',
    description: 'Deletes a sampling rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleName: z
        .string()
        .meta({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        })
        .exactOptional(),
      RuleARN: z
        .string()
        .meta({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        })
        .exactOptional(),
    }),
  )
  .output(DeleteSamplingRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
