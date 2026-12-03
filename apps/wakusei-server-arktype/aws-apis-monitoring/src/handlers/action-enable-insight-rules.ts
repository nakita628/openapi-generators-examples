import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      RuleNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InsightRuleNameSchema).array(),
      ),
      Action: type("'EnableInsightRules'"),
      Version: type("'2010-08-01'"),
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
  .input(type({ Action: type("'EnableInsightRules'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
