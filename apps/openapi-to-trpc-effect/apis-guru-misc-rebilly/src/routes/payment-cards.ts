import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ContactObjectSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const paymentCardsRouter = t.router({
  getPaymentCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          q: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentCardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentCardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentCardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          body: Schema.Union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentCardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          billingAddress: Schema.optionalKey(
            ContactObjectSchema.annotate({ description: 'The billing address.' }),
          ),
          customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
          cvv: Schema.optionalKey(
            Schema.String.annotate({ description: "Card's cvv (card verification value)." }),
          ),
          expMonth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "Card's expiration month.",
            }),
          ),
          expYear: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "Card's expiration year.",
            }),
          ),
          stickyGatewayAccountId: Schema.optionalKey(
            ResourceIdSchema.annotate({ description: 'Sticky gateway account ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentCardsIdDeactivation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
