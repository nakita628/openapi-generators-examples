import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ListenerArn: z.string().exactOptional(),
      RuleArns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RuleArnSchema),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      PageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(400),
        )
        .exactOptional(),
      Action: z.literal('DescribeRules'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('DescribeRules'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
