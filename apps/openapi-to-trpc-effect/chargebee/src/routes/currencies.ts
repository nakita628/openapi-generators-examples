import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  postCurrenciesSiteCurrencyIdAddSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'site-currency-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduled_at: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          currency: CurrencySchema.annotate({
            description: 'Resource object representing currency\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrencies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: CurrencySchema.annotate({
            description: 'Resource object representing currency\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesSiteCurrencyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'site-currency-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: CurrencySchema.annotate({
            description: 'Resource object representing currency\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'site-currency-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: CurrencySchema.annotate({
            description: 'Resource object representing currency\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyIdRemoveSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'site-currency-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduled_at: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          currency: CurrencySchema.annotate({
            description: 'Resource object representing currency\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesList: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              currency: CurrencySchema.annotate({
                description: 'Resource object representing currency',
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
