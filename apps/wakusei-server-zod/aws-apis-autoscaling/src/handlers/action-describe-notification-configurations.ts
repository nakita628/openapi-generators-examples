import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AutoScalingGroupNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DescribeNotificationConfigurations'),
      Version: z.literal('2011-01-01'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNotificationConfigurations'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
