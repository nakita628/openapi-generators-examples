import { os } from '@orpc/server'
import * as z from 'zod'
import { ActionSchema, RuleConditionSchema } from '../components'

export const getActionModifyRule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyRule',
    description:
      '<p>Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleArn: z.string(),
      Conditions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RuleConditionSchema),
        )
        .exactOptional(),
      Actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ActionSchema),
        )
        .exactOptional(),
      Action: z.literal('ModifyRule'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyRule = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyRule',
    description:
      '<p>Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged.</p> <p>To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyRule'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
