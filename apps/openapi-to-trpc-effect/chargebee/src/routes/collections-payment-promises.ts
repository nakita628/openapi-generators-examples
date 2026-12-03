import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CollectionsPaymentPromiseSchema } from '../components'

const t = initTRPC.create()

export const collectionsPaymentPromisesRouter = t.router({
  getCollectionsPaymentPromises: t.procedure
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
          customer_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['Azq8CVnhdtD7C1xD'], jsonSchemaDeprecated: false }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['inv_123'], jsonSchemaDeprecated: false }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['active', 'fulfilled', 'broken', 'cancelled']).annotate({
                  description:
                    '* `active` - active\n* `fulfilled` - fulfilled\n* `broken` - broken\n* `cancelled` - cancelled',
                  jsonSchemaExamples: [null],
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
              collections_payment_promise: CollectionsPaymentPromiseSchema.annotate({
                description: 'Resource object representing collections_payment_promise',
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
  postCollectionsPaymentPromises: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collections_payment_promises: Schema.Array(
            CollectionsPaymentPromiseSchema.annotate({
              description: 'Resource object representing collections_payment_promise',
            }),
          ).annotate({
            description: 'One `collections_payment_promise` resource for each covered invoice.\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'collections-payment-promise-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collections_payment_promise: CollectionsPaymentPromiseSchema.annotate({
            description: 'The updated `collections_payment_promise` resource.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'collections-payment-promise-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collections_payment_promise: CollectionsPaymentPromiseSchema.annotate({
            description: 'The updated `collections_payment_promise` resource.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'collections-payment-promise-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collections_payment_promise: CollectionsPaymentPromiseSchema.annotate({
            description: 'The updated `collections_payment_promise` resource.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
