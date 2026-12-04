import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionResponseIpRangeNoPagingSchema,
  CollectionResponseWebhookSubscriptionNoPagingSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const metaRouter = t.router({
  getMetaNetworkOrigins202609IpRanges: t.procedure
    .input(
      v.partial(
        v.object({
          direction: v.pipe(
            v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
          service: v.pipe(
            v.array(
              v.pipe(
                v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponseIpRangeNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesSimple: t.procedure
    .input(
      v.partial(
        v.object({
          direction: v.pipe(
            v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
          service: v.pipe(
            v.array(
              v.pipe(
                v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseWebhookSubscriptionNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        'subscription-id': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        'subscription-id': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
