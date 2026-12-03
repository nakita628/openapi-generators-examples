import { os } from '@orpc/server'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

export const getActionDescribeAutoScalingInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAutoScalingInstances',
    description: 'Gets information about the Auto Scaling instances in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen19Schema),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeAutoScalingInstances'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAutoScalingInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAutoScalingInstances',
    description: 'Gets information about the Auto Scaling instances in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeAutoScalingInstances'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
