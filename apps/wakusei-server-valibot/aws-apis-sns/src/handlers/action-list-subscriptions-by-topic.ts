import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListSubscriptionsByTopic = os
  .route({
    method: 'GET',
    path: '/#Action=ListSubscriptionsByTopic',
    description:
      '<p>Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptionsByTopic</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TopicArn: v.string(),
      NextToken: v.optional(v.string()),
      Action: v.literal('ListSubscriptionsByTopic'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListSubscriptionsByTopic = os
  .route({
    method: 'POST',
    path: '/#Action=ListSubscriptionsByTopic',
    description:
      '<p>Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a <code>NextToken</code> is also returned. Use the <code>NextToken</code> parameter in a new <code>ListSubscriptionsByTopic</code> call to get further results.</p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NextToken: v.optional(v.string()),
      Action: v.literal('ListSubscriptionsByTopic'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
