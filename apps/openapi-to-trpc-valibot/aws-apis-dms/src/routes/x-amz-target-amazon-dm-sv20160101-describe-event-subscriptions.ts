import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeEventSubscriptionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          SubscriptionName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The name of the DMS event subscription to be described.'),
            ),
          ]),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeEventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
