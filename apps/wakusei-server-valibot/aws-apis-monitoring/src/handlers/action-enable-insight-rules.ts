import { os } from '@orpc/server'
import * as v from 'valibot'
import { InsightRuleNameSchema } from '../components'

export const getActionEnableInsightRules = os
  .route({
    method: 'GET',
    path: '/#Action=EnableInsightRules',
    description:
      'Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      RuleNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(InsightRuleNameSchema),
      ),
      Action: v.literal('EnableInsightRules'),
      Version: v.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableInsightRules = os
  .route({
    method: 'POST',
    path: '/#Action=EnableInsightRules',
    description:
      'Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('EnableInsightRules'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
