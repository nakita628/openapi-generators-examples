import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmptySchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PostPaymentMethodsSchema,
} from '../components'

const t = initTRPC.create()

export const paymentMethodsRouter = t.router({
  getPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(PostPaymentMethodsSchema))
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentMethodsPaymentMethodId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentMethodsPaymentMethodId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentMethodId: Schema.String, body: EmptySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentMethodId: Schema.String,
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          stripeSetupIntentSecret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
