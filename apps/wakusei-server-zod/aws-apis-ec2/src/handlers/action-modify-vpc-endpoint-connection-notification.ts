import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyVpcEndpointConnectionNotification = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcEndpointConnectionNotification',
    description:
      'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ConnectionNotificationId: z.string(),
      ConnectionNotificationArn: z.string().exactOptional(),
      ConnectionEvents: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ModifyVpcEndpointConnectionNotification'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcEndpointConnectionNotification = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcEndpointConnectionNotification',
    description:
      'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyVpcEndpointConnectionNotification'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
