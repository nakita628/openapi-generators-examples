import { os } from '@orpc/server'
import * as z from 'zod'
import { RuleSchema } from '../components'

export const getRulesRuleId = os
  .route({
    method: 'GET',
    path: '/rules/{rule-id}',
    tags: ['rules'],
    summary: 'Retrieve rule data',
  })
  .input(z.object({ 'rule-id': z.string() }))
  .output(
    z
      .object({ rule: RuleSchema.meta({ description: 'Resource object representing rule' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
