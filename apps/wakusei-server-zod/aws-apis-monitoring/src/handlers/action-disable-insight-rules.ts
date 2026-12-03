import { os } from '@orpc/server'
import * as z from 'zod'
import { InsightRuleNameSchema } from '../components'

export const getActionDisableInsightRules = os
  .route({
    method: 'GET',
    path: '/#Action=DisableInsightRules',
    description:
      'Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InsightRuleNameSchema),
      ),
      Action: z.literal('DisableInsightRules'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableInsightRules = os
  .route({
    method: 'POST',
    path: '/#Action=DisableInsightRules',
    description:
      'Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DisableInsightRules'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
