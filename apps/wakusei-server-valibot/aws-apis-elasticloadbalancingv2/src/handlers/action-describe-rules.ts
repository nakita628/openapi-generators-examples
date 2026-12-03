import { os } from '@orpc/server'
import * as v from 'valibot'
import { RuleArnSchema } from '../components'

export const getActionDescribeRules = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeRules',
    description:
      'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ListenerArn: v.optional(v.string()),
      RuleArns: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RuleArnSchema),
        ),
      ),
      Marker: v.optional(v.string()),
      PageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(400),
        ),
      ),
      Action: v.literal('DescribeRules'),
      Version: v.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeRules = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeRules',
    description:
      'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DescribeRules'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
