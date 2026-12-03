import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyEventSubscription',
    description:
      "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionName: z.string(),
      SnsTopicArn: z.string().exactOptional(),
      SourceType: z.string().exactOptional(),
      EventCategories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Enabled: z.stringbool().exactOptional(),
      Action: z.literal('ModifyEventSubscription'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyEventSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyEventSubscription',
    description:
      "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyEventSubscription'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
