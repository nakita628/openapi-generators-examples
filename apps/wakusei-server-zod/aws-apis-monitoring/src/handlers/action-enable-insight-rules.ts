import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      RuleNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InsightRuleNameSchema),
      ),
      Action: z.literal('EnableInsightRules'),
      Version: z.literal('2010-08-01'),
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
  .input(z.object({ Action: z.literal('EnableInsightRules'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
