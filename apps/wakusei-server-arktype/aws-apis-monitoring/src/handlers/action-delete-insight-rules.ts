import { os } from '@orpc/server'
import { type } from 'arktype'
import { InsightRuleNameSchema } from '../components'

export const getActionDeleteInsightRules = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteInsightRules',
    description:
      '<p>Permanently deletes the specified Contributor Insights rules.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      RuleNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InsightRuleNameSchema).array(),
      ),
      Action: type("'DeleteInsightRules'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteInsightRules = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteInsightRules',
    description:
      '<p>Permanently deletes the specified Contributor Insights rules.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteInsightRules'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
