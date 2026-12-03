import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      RuleNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InsightRuleNameSchema).array(),
      ),
      Action: type("'DisableInsightRules'"),
      Version: type("'2010-08-01'"),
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
  .input(type({ Action: type("'DisableInsightRules'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
