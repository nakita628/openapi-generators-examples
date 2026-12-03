import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  OrderAuthorizeResponseSchema,
  OrderConfirmApplicationContextSchema,
  OrderRequestSchema,
  OrderSchema,
  OrderTrackerRequestSchema,
  OrderUpdateCallbackRequestSchema,
  OrderUpdateCallbackResponseSchema,
  PatchRequestSchema,
  PaymentSourceSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2CheckoutOrders: t.procedure
    .input(Schema.toStandardSchemaV1(OrderRequestSchema))
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CheckoutOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z_]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          body: PatchRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdConfirmPaymentSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          payment_source: PaymentSourceSchema,
          application_context: Schema.optionalKey(OrderConfirmApplicationContextSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          payment_source: Schema.optionalKey(
            (() => {
              const M0 = PaymentSourceSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderAuthorizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          payment_source: Schema.optionalKey(
            (() => {
              const M0 = PaymentSourceSchema
              const M1 = Schema.Unknown
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          body: OrderTrackerRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersIdTrackersTrackerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          tracker_id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          body: PatchRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersOrderUpdateCallback: t.procedure
    .input(Schema.toStandardSchemaV1(OrderUpdateCallbackRequestSchema))
    .output(Schema.toStandardSchemaV1(OrderUpdateCallbackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
