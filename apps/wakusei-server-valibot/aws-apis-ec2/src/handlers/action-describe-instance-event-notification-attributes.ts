import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeInstanceEventNotificationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstanceEventNotificationAttributes',
    description:
      'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeInstanceEventNotificationAttributes'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeInstanceEventNotificationAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeInstanceEventNotificationAttributes',
    description:
      'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeInstanceEventNotificationAttributes'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
