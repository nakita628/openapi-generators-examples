import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      RuleArn: type('string'),
      'Conditions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RuleConditionSchema).array(),
      ),
      'Actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ActionSchema).array(),
      ),
      Action: type("'ModifyRule'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'ModifyRule'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
