import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeAutoScalingNotificationTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAutoScalingNotificationTypes',
    description: 'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DescribeAutoScalingNotificationTypes'"), Version: type("'2011-01-01'") }),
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
    type({ Action: type("'DescribeAutoScalingNotificationTypes'"), Version: type("'2011-01-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
