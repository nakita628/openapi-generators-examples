import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  Authorization2Schema,
  Capture2Schema,
  CaptureRequestSchema,
  FindEligibleMethodsRequestSchema,
  FindEligibleMethodsResponseSchema,
  MoneySchema,
  PaymentInstruction2Schema,
  RefundSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2PaymentsAuthorizationsAuthorizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Authorization2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          body: CaptureRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Capture2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdReauthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          amount: Schema.optionalKey(
            (() => {
              const M0 = MoneySchema
              const M1 = Schema.Unknown.annotate({
                description: 'The amount to reauthorize for an authorized payment.',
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
    .output(Schema.toStandardSchemaV1(Authorization2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdVoid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Authorization2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsCapturesCaptureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capture_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Capture2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsCapturesCaptureIdRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capture_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          amount: Schema.optionalKey(
            (() => {
              const M0 = MoneySchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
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
          custom_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 127, {
                expected: 'a string of at most 127 characters',
              }),
            ).annotate({
              description:
                'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
            }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 127, {
                expected: 'a string of at most 127 characters',
              }),
            ).annotate({
              description:
                'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
            }),
          ),
          note_to_payer: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
            }),
          ),
          payment_instruction: Schema.optionalKey(
            (() => {
              const M0 = PaymentInstruction2Schema
              const M1 = Schema.Unknown.annotate({
                description:
                  'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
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
    .output(Schema.toStandardSchemaV1(RefundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsFindEligibleMethods: t.procedure
    .input(Schema.toStandardSchemaV1(FindEligibleMethodsRequestSchema))
    .output(Schema.toStandardSchemaV1(FindEligibleMethodsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsRefundsRefundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refund_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
