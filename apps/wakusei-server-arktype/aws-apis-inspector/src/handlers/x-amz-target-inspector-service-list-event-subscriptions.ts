import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListEventSubscriptionsResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceListEventSubscriptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListEventSubscriptions',
    description:
      'Lists all the event subscriptions for the assessment template that is specified by the ARN of the assessment template. For more information, see <a>SubscribeToEvent</a> and <a>UnsubscribeFromEvent</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'resourceArn?': type(ArnSchema).and(
        type('unknown').describe(
          'The ARN of the assessment template for which you want to list the existing event subscriptions.',
        ),
      ),
    }),
  )
  .output(ListEventSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
