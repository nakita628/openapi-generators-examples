import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeEventSubscriptionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        SubscriptionName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The name of the DMS event subscription to be described.' }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
