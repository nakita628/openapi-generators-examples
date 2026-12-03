import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getApiCard: t.procedure.input(v.partial(v.object({ type: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCardTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceCryptoAddress: t.procedure
    .input(v.partial(v.object({ cryptoType: v.pipe(v.string(), v.maxCodePoints(100)) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFinanceCryptoAddressTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceIbanCountryCode: t.procedure
    .input(v.object({ countryCode: v.pipe(v.string(), v.maxCodePoints(2)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFinanceVatValidator: t.procedure
    .input(v.object({ country: v.string(), vat: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMiscCultures: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMiscRandomAddress: t.procedure
    .input(
      v.object({
        number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        culture: v.optional(v.pipe(v.string(), v.maxCodePoints(100)), 'en'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiName: t.procedure
    .input(
      v.object({
        nameType: NameTypeSchema,
        quantity: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(5000),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNameBrandName: t.procedure
    .input(v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNameBusinessName: t.procedure
    .input(
      v.object({
        number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        cultureCode: v.optional(v.string(), 'en_US'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNameCultures: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiNameSuggestions: t.procedure
    .input(v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPhoneGenerate: t.procedure
    .input(
      v.object({
        CountryCode: v.pipe(v.string(), v.maxCodePoints(2)),
        Quantity: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneIMEI: t.procedure
    .input(
      v.object({
        Quantity: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneValidate: t.procedure
    .input(
      v.object({
        telephone: v.pipe(v.string(), v.maxCodePoints(25)),
        CountryCode: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSocialNumber: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSocialNumber: t.procedure
    .input(
      v.object({
        idType: IdTypeSchema,
        country: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        number: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextHumanize: t.procedure.input(TextDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTextLoremIpsum: t.procedure
    .input(
      v.object({
        loremType: LoremTypeSchema,
        type: TextTypeSchema,
        number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTextPassword: t.procedure
    .input(
      v.object({
        length: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(3),
          v.maxValue(250),
        ),
        hasDigits: v.boolean(),
        hasUppercase: v.boolean(),
        hasSpecial: v.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextReview: t.procedure
    .input(
      v.object({
        product: v.pipe(v.string(), v.maxCodePoints(50)),
        quantity: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextTransform: t.procedure
    .input(
      v.object({
        textActionType: TextActionTypeSchema,
        caseType: v.optional(CaseTypeSchema),
        find: v.optional(v.string()),
        replace: v.optional(v.string()),
        text: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
