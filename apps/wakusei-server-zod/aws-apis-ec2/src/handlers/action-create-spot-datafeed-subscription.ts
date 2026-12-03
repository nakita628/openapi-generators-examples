import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateSpotDatafeedSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSpotDatafeedSubscription',
    description:
      'Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Bucket: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Prefix: z.string().exactOptional(),
      Action: z.literal('CreateSpotDatafeedSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateSpotDatafeedSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=CreateSpotDatafeedSubscription',
    description:
      'Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateSpotDatafeedSubscription'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
