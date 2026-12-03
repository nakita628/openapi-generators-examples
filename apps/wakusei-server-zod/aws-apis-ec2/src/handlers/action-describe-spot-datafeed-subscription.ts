import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeSpotDatafeedSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSpotDatafeedSubscription',
    description:
      'Describes the data feed for Spot Instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeSpotDatafeedSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSpotDatafeedSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSpotDatafeedSubscription',
    description:
      'Describes the data feed for Spot Instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeSpotDatafeedSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
