import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeEventSubscriptionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
    description:
      '<p>Lists all the event subscriptions for a customer account. The description of a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>. </p> <p>If you specify <code>SubscriptionName</code>, this action lists the description for that subscription.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      SubscriptionName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the DMS event subscription to be described.')),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeEventSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
