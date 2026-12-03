import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeAutoScalingNotificationTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAutoScalingNotificationTypes',
    description: 'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeAutoScalingNotificationTypes'),
      Version: z.literal('2011-01-01'),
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
    z.object({
      Action: z.literal('DescribeAutoScalingNotificationTypes'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
