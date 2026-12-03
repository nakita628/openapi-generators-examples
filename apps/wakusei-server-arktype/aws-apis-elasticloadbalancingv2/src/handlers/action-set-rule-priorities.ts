import { os } from '@orpc/server'
import { type } from 'arktype'
import { RulePriorityPairSchema } from '../components'

export const getActionSetRulePriorities = os
  .route({
    method: 'GET',
    path: '/#Action=SetRulePriorities',
    description:
      '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      RulePriorities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RulePriorityPairSchema).array(),
      ),
      Action: type("'SetRulePriorities'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetRulePriorities = os
  .route({
    method: 'POST',
    path: '/#Action=SetRulePriorities',
    description:
      '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SetRulePriorities'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
