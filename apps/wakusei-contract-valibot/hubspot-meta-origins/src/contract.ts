import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CollectionResponseIpRangeNoPagingSchema,
  CollectionResponseWebhookSubscriptionNoPagingSchema,
  WebhookSubscriptionSchema,
} from './components'

export const contract = {
  getMetaNetworkOrigins202609IpRanges: oc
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
      v.object({
        direction: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', enum: ['INGRESS', 'EGRESS'], examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        service: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: {
                  type: 'string',
                  enum: ['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'],
                  examples: [null],
                },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseIpRangeNoPagingSchema),
  getMetaNetworkOrigins202609IpRangesSimple: oc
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
      v.object({
        direction: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', enum: ['INGRESS', 'EGRESS'], examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        service: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: {
                  type: 'string',
                  enum: ['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'],
                  examples: [null],
                },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    ),
  getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: oc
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseWebhookSubscriptionNoPagingSchema),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: oc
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        webhookUrl: v.pipe(
          v.string(),
          v.description(
            'The URL to which webhook events will be sent. This must be a valid URL in string format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(WebhookSubscriptionSchema),
  deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId: oc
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        'subscription-id': v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest: oc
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        'subscription-id': v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
}
