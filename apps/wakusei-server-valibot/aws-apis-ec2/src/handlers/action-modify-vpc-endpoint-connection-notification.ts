import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ConnectionNotificationId: v.string(),
      ConnectionNotificationArn: v.optional(v.string()),
      ConnectionEvents: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Action: v.literal('ModifyVpcEndpointConnectionNotification'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ModifyVpcEndpointConnectionNotification'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
