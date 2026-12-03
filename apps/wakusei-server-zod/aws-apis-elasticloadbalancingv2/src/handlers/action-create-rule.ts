import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ListenerArn: z.string(),
      Conditions: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RuleConditionSchema),
      ),
      Priority: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50000),
      ),
      Actions: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ActionSchema),
      ),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema).min(1),
        )
        .exactOptional(),
      Action: z.literal('CreateRule'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('CreateRule'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
