import { os } from '@orpc/server'
import * as v from 'valibot'
import { RuleSchema } from '../components'

export const getRulesRuleId = os
  .route({
    method: 'GET',
    path: '/rules/{rule-id}',
    tags: ['rules'],
    summary: 'Retrieve rule data',
  })
  .input(v.object({ 'rule-id': v.string() }))
  .output(
    v.pipe(
      v.object({ rule: v.pipe(RuleSchema, v.description('Resource object representing rule')) }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
