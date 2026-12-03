import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      RulePriorities: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RulePriorityPairSchema),
      ),
      Action: v.literal('SetRulePriorities'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('SetRulePriorities'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
