import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ServiceId: z.string().exactOptional(),
      VpcEndpointId: z.string().exactOptional(),
      ConnectionNotificationArn: z.string(),
      ConnectionEvents: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('CreateVpcEndpointConnectionNotification'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('CreateVpcEndpointConnectionNotification'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
