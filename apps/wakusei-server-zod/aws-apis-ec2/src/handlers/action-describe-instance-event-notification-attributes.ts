import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeInstanceEventNotificationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstanceEventNotificationAttributes',
    description:
      'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeInstanceEventNotificationAttributes'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DescribeInstanceEventNotificationAttributes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
