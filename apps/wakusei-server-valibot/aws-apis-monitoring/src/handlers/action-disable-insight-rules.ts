import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      RuleNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(InsightRuleNameSchema),
      ),
      Action: v.literal('DisableInsightRules'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('DisableInsightRules'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
