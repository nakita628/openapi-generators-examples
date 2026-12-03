import { os } from '@orpc/server'
import { DescribeEventBusRequestSchema, DescribeEventBusResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDescribeEventBus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribeEventBus',
    description:
      '<p>Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time.</p> <p> To enable your account to receive events from other accounts on its default event bus, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutPermission.html">PutPermission</a>.</p> <p>For more information about partner event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEventBus.html">CreateEventBus</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeEventBusRequestSchema)
  .output(DescribeEventBusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
