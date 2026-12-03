import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponseIpRangeNoPagingSchema,
  CollectionResponseWebhookSubscriptionNoPagingSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const metaRouter = t.router({
  getMetaNetworkOrigins202609IpRanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['INGRESS', 'EGRESS']).annotate({ jsonSchemaExamples: [null] }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          service: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']).annotate({
                jsonSchemaExamples: [null],
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseIpRangeNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesSimple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['INGRESS', 'EGRESS']).annotate({ jsonSchemaExamples: [null] }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          service: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']).annotate({
                jsonSchemaExamples: [null],
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWebhookSubscriptionNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          webhookUrl: Schema.String.annotate({
            description:
              'The URL to which webhook events will be sent. This must be a valid URL in string format.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          'subscription-id': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          'subscription-id': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
