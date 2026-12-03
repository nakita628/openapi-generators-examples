import { os } from '@orpc/server'
import { type } from 'arktype'
import { RuleSchema } from '../components'

export const getRulesRuleId = os
  .route({
    method: 'GET',
    path: '/rules/{rule-id}',
    tags: ['rules'],
    summary: 'Retrieve rule data',
  })
  .input(type({ 'rule-id': type('string') }))
  .output(type({ rule: RuleSchema.describe('Resource object representing rule') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
