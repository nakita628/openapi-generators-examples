import { os } from '@orpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDescribeNotificationConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNotificationConfigurations',
    description:
      'Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringMaxLen255Schema),
        ),
      ),
      NextToken: v.optional(v.string()),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Action: v.literal('DescribeNotificationConfigurations'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNotificationConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNotificationConfigurations',
    description:
      'Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeNotificationConfigurations'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
