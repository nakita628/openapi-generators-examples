import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CollectionResponseIpRangeNoPagingSchema,
  CollectionResponseWebhookSubscriptionNoPagingSchema,
  WebhookSubscriptionSchema,
} from '../components'

export const getMetaNetworkOrigins202609IpRanges = os
  .route({
    method: 'GET',
    path: '/meta/network-origins/2026-09/ip-ranges',
    tags: ['Basic'],
    summary: 'Retrieve IP Ranges',
    description:
      'Retrieve the list of IP ranges associated with different services and directions. This endpoint can be used to obtain IP range information for specific services such as EMAIL, API, DNS, WEB_SCRAPING, and TEST_SERVICE. The results can be filtered by the direction of network traffic, either INGRESS or EGRESS.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'direction?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'INGRESS' | 'EGRESS'").array(),
      ),
      'service?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'EMAIL' | 'API' | 'DNS' | 'WEB_SCRAPING' | 'TEST_SERVICE'").array(),
      ),
    }),
  )
  .output(CollectionResponseIpRangeNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetaNetworkOrigins202609IpRangesSimple = os
  .route({
    method: 'GET',
    path: '/meta/network-origins/2026-09/ip-ranges/simple',
    tags: ['Basic'],
    summary: 'Retrieve IP Ranges',
    description:
      'Retrieve a simplified list of IP ranges associated with specific network origins in the HubSpot system. This endpoint allows filtering by direction and service type, making it useful for understanding network configurations and managing access controls.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'direction?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'INGRESS' | 'EGRESS'").array(),
      ),
      'service?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'EMAIL' | 'API' | 'DNS' | 'WEB_SCRAPING' | 'TEST_SERVICE'").array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId = os
  .route({
    method: 'GET',
    path: '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}',
    tags: ['Basic'],
    summary: 'Retrieve subscriptions',
    description:
      'Retrieve the list of webhook subscriptions for a specific app identified by the appId. This endpoint returns the webhook subscription details associated with the provided appId, allowing you to manage and monitor webhook integrations effectively.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(CollectionResponseWebhookSubscriptionNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId = os
  .route({
    method: 'POST',
    path: '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}',
    tags: ['Basic'],
    summary: 'Create webhook subscription',
    description:
      'Create a new webhook subscription for the specified app in your HubSpot account. This endpoint requires a valid webhook URL in the request body. Upon successful creation, the response includes the details of the new subscription along with a URL to access it.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      webhookUrl: type('string').describe(
        'The URL to which webhook events will be sent. This must be a valid URL in string format.',
      ),
    }),
  )
  .output(WebhookSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}',
    tags: ['Basic'],
    summary: 'Delete subscription',
    description:
      'Remove a specific webhook subscription for a given app. This operation is useful when you want to stop receiving webhook events for a particular subscription. The endpoint requires authentication and the subscription ID to identify which subscription to delete.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'subscription-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest = os
  .route({
    method: 'POST',
    path: '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}/test',
    tags: ['Advanced'],
    summary: 'Test webhook subscription',
    description:
      'Trigger a test for a specific webhook subscription identified by the subscription ID. This endpoint is useful for verifying the configuration and functionality of webhook subscriptions in your application.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'subscription-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
