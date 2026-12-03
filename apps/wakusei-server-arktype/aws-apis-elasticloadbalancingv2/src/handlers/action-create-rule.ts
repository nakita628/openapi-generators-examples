import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActionSchema, RuleConditionSchema, TagSchema } from '../components'

export const getActionCreateRule = os
  .route({
    method: 'GET',
    path: '/#Action=CreateRule',
    description:
      '<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ListenerArn: type('string'),
      Conditions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RuleConditionSchema).array(),
      ),
      Priority: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      Actions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ActionSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: type("'CreateRule'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateRule = os
  .route({
    method: 'POST',
    path: '/#Action=CreateRule',
    description:
      '<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateRule'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
