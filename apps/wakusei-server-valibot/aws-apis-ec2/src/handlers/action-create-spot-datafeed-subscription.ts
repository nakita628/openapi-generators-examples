import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateSpotDatafeedSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSpotDatafeedSubscription',
    description:
      'Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Bucket: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Prefix: v.optional(v.string()),
      Action: v.literal('CreateSpotDatafeedSubscription'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('CreateSpotDatafeedSubscription'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
