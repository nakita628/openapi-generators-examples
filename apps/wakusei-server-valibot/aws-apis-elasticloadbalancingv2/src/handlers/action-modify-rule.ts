import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      RuleArn: v.string(),
      Conditions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RuleConditionSchema),
        ),
      ),
      Actions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ActionSchema),
        ),
      ),
      Action: v.literal('ModifyRule'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('ModifyRule'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
