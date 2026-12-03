import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CustomerVaultPaymentTokensResponseSchema,
  PaymentTokenRequestSchema,
  PaymentTokenResponseSchema,
  SetupTokenRequestSchema,
  SetupTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3VaultPaymentTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          total_required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerVaultPaymentTokensResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3VaultPaymentTokens: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VaultPaymentTokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3VaultPaymentTokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3VaultSetupTokens: t.procedure
    .input(Schema.toStandardSchemaV1(SetupTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(SetupTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VaultSetupTokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetupTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
