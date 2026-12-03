import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionCreateVpcEndpointConnectionNotification = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVpcEndpointConnectionNotification',
    description:
      '<p>Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A connection notification notifies you of specific endpoint events. You must create an SNS topic to receive notifications. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Create a Topic</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.</p> <p>You can create a connection notification for interface endpoints only.</p>',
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
      ServiceId: v.optional(v.string()),
      VpcEndpointId: v.optional(v.string()),
      ConnectionNotificationArn: v.string(),
      ConnectionEvents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('CreateVpcEndpointConnectionNotification'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVpcEndpointConnectionNotification = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVpcEndpointConnectionNotification',
    description:
      '<p>Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A connection notification notifies you of specific endpoint events. You must create an SNS topic to receive notifications. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Create a Topic</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.</p> <p>You can create a connection notification for interface endpoints only.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateVpcEndpointConnectionNotification'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
