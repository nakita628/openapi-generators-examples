import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponseIpRangeNoPagingSchema,
  CollectionResponseWebhookSubscriptionNoPagingSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const metaRouter = t.router({
  getMetaNetworkOrigins202609IpRanges: t.procedure
    .input(
      z.object({
        direction: z
          .array(z.enum(['INGRESS', 'EGRESS']).meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        service: z
          .array(
            z
              .enum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'])
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseIpRangeNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesSimple: t.procedure
    .input(
      z.object({
        direction: z
          .array(z.enum(['INGRESS', 'EGRESS']).meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        service: z
          .array(
            z
              .enum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'])
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(
      z.object({
        appId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponseWebhookSubscriptionNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(
      z.object({
        appId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        webhookUrl: z
          .string()
          .meta({
            description:
              'The URL to which webhook events will be sent. This must be a valid URL in string format.',
            examples: [null],
          }),
      }),
    )
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId: t.procedure
    .input(
      z.object({
        appId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        'subscription-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest: t.procedure
    .input(
      z.object({
        appId: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        'subscription-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
