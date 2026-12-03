import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeAutoScalingNotificationTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAutoScalingNotificationTypes',
    description: 'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeAutoScalingNotificationTypes'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAutoScalingNotificationTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAutoScalingNotificationTypes',
    description: 'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeAutoScalingNotificationTypes'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
