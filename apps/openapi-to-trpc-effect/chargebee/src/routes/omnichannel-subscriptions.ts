import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OmnichannelSubscriptionSchema, OmnichannelTransactionSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionsRouter = t.router({
  postOmnichannelSubscriptionsOmnichannelSubscriptionIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'omnichannel-subscription-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          omnichannel_subscription: OmnichannelSubscriptionSchema.annotate({
            description: 'Resource object representing Omnichannel subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'omnichannel-subscription-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          omnichannel_subscription: OmnichannelSubscriptionSchema.annotate({
            description: 'Resource object representing Omnichannel subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'omnichannel-subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              omnichannel_transaction: OmnichannelTransactionSchema.annotate({
                description: 'Resource object representing omnichannel_transaction',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'apple_app_store',
                  'google_play_store',
                  'roku',
                  'amazon_app_store',
                ]).annotate({
                  description:
                    '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'apple_app_store',
                  'google_play_store',
                  'roku',
                  'amazon_app_store',
                ]).annotate({
                  description:
                    '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'apple_app_store',
                  'google_play_store',
                  'roku',
                  'amazon_app_store',
                ]).annotate({
                  description:
                    '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'apple_app_store',
                  'google_play_store',
                  'roku',
                  'amazon_app_store',
                ]).annotate({
                  description:
                    '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['apple_app_store'], jsonSchemaDeprecated: false }),
          ),
          customer_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['8gsnbYfsMLds'], jsonSchemaDeprecated: false }),
          ),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              jsonSchemaExamples: ['os_1mLYRDcVIHV1nd3'],
              jsonSchemaDeprecated: false,
            }),
          ),
          id_at_source: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['2000001162945130'], jsonSchemaDeprecated: false }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1777556762'], jsonSchemaDeprecated: false }),
          ),
          purchased_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1777556271'], jsonSchemaDeprecated: false }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literals(['created_at', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              desc: Schema.optionalKey(
                Schema.Literals(['created_at', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
          omnichannel_subscription_item: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(
                Schema.Struct({
                  is: Schema.optionalKey(
                    Schema.Literals([
                      'active',
                      'expired',
                      'cancelled',
                      'in_dunning',
                      'in_grace_period',
                      'paused',
                    ]).annotate({
                      description:
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  is_not: Schema.optionalKey(
                    Schema.Literals([
                      'active',
                      'expired',
                      'cancelled',
                      'in_dunning',
                      'in_grace_period',
                      'paused',
                    ]).annotate({
                      description:
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  in: Schema.optionalKey(
                    Schema.Literals([
                      'active',
                      'expired',
                      'cancelled',
                      'in_dunning',
                      'in_grace_period',
                      'paused',
                    ]).annotate({
                      description:
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  not_in: Schema.optionalKey(
                    Schema.Literals([
                      'active',
                      'expired',
                      'cancelled',
                      'in_dunning',
                      'in_grace_period',
                      'paused',
                    ]).annotate({
                      description:
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                }).annotate({
                  description:
                    "Status of the `omnichannel_subscription_item`.\n[Learn more](omnichannel_statuses)\nabout status and their mapping with the store's status.\n",
                  jsonSchemaExamples: ['active'],
                  jsonSchemaDeprecated: false,
                }),
              ),
              item_id_at_source: Schema.optionalKey(
                Schema.Struct({
                  is: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ),
                  is_not: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ),
                  starts_with: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ),
                }).annotate({
                  description:
                    'Product ID in the [`source`](omnichannel_subscriptions#omnichannel_subscription_source).\n',
                  jsonSchemaExamples: ['gold'],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              omnichannel_subscription: OmnichannelSubscriptionSchema.annotate({
                description: 'Resource object representing omnichannel_subscription',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
