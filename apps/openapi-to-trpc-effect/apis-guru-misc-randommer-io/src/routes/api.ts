import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CaseTypeSchema,
  IdTypeSchema,
  LoremTypeSchema,
  NameTypeSchema,
  TextActionTypeSchema,
  TextDtoSchema,
  TextTypeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCard: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCardTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceCryptoAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cryptoType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFinanceCryptoAddressTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceIbanCountryCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFinanceVatValidator: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, vat: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMiscCultures: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMiscRandomAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
          culture: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nameType: NameTypeSchema,
          quantity: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNameBrandName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startingWords: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNameBusinessName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
          cultureCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en_US'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNameCultures: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiNameSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startingWords: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPhoneGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CountryCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ),
          Quantity: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneIMEI: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Quantity: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telephone: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
            }),
          ),
          CountryCode: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2, {
                expected: 'a string of at most 2 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSocialNumber: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSocialNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idType: IdTypeSchema,
          country: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ),
          number: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextHumanize: t.procedure.input(Schema.toStandardSchemaV1(TextDtoSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTextLoremIpsum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loremType: LoremTypeSchema,
          type: TextTypeSchema,
          number: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTextPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(3),
            Schema.isLessThanOrEqualTo(250),
          ),
          hasDigits: Schema.Boolean,
          hasUppercase: Schema.Boolean,
          hasSpecial: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          quantity: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextTransform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          textActionType: TextActionTypeSchema,
          caseType: Schema.optionalKey(CaseTypeSchema),
          find: Schema.optionalKey(Schema.String),
          replace: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
