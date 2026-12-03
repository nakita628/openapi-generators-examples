import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      RuleNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InsightRuleNameSchema),
      ),
      Action: z.literal('DeleteInsightRules'),
      Version: z.literal('2010-08-01'),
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
  .input(z.object({ Action: z.literal('DeleteInsightRules'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
