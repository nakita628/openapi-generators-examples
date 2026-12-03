import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GiftSchema, InvoiceSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const giftsRouter = t.router({
  postGiftsCreateForItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift: GiftSchema.annotate({ description: 'Resource object representing gift\n' }),
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'gift-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift: GiftSchema.annotate({ description: 'Resource object representing gift\n' }),
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdUpdateGift: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'gift-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift: GiftSchema.annotate({ description: 'Resource object representing gift\n' }),
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifts: t.procedure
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
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'scheduled',
                  'unclaimed',
                  'claimed',
                  'cancelled',
                  'expired',
                ]).annotate({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'scheduled',
                  'unclaimed',
                  'claimed',
                  'cancelled',
                  'expired',
                ]).annotate({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'scheduled',
                  'unclaimed',
                  'claimed',
                  'cancelled',
                  'expired',
                ]).annotate({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'scheduled',
                  'unclaimed',
                  'claimed',
                  'cancelled',
                  'expired',
                ]).annotate({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['claimed'], jsonSchemaDeprecated: false }),
          ),
          gift_receiver: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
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
                    'Email of the receiver. All gift related emails are sent to this email.\n',
                  jsonSchemaExamples: ['john@test.com'],
                  jsonSchemaDeprecated: false,
                }),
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
                }).annotate({
                  description: 'Receiver customer id.\n',
                  jsonSchemaExamples: ['1xRt6ifdr'],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          gifter: Schema.optionalKey(
            Schema.Struct({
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
                }).annotate({
                  description: 'Gifter customer id.\n',
                  jsonSchemaExamples: ['1xRt6ifdr'],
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
              gift: GiftSchema.annotate({ description: 'Resource object representing gift' }),
              subscription: SubscriptionSchema.annotate({
                description: 'Resource object representing subscription',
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
  getGiftsGiftId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'gift-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift: GiftSchema.annotate({ description: 'Resource object representing gift\n' }),
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdClaim: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'gift-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift: GiftSchema.annotate({ description: 'Resource object representing gift\n' }),
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
