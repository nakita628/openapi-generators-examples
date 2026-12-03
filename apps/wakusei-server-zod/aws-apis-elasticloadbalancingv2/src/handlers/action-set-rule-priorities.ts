import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      RulePriorities: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RulePriorityPairSchema),
      ),
      Action: z.literal('SetRulePriorities'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('SetRulePriorities'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
