import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeInstanceEventNotificationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstanceEventNotificationAttributes',
    description:
      'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeInstanceEventNotificationAttributes'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'DescribeInstanceEventNotificationAttributes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
