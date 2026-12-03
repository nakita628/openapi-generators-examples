import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiCard: t.procedure.input(z.object({ type: z.string().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCardTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceCryptoAddress: t.procedure
    .input(z.object({ cryptoType: z.string().max(100).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFinanceCryptoAddressTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFinanceIbanCountryCode: t.procedure
    .input(z.object({ countryCode: z.string().max(2) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFinanceVatValidator: t.procedure
    .input(z.object({ country: z.string(), vat: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMiscCultures: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMiscRandomAddress: t.procedure
    .input(
      z.object({
        number: z.int32().min(1).max(1000),
        culture: z.string().max(100).default('en').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiName: t.procedure
    .input(z.object({ nameType: NameTypeSchema, quantity: z.int32().min(1).max(5000) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNameBrandName: t.procedure
    .input(z.object({ startingWords: z.string().max(100) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNameBusinessName: t.procedure
    .input(
      z.object({
        number: z.int32().min(1).max(1000),
        cultureCode: z.string().default('en_US').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNameCultures: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiNameSuggestions: t.procedure
    .input(z.object({ startingWords: z.string().max(100) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPhoneGenerate: t.procedure
    .input(z.object({ CountryCode: z.string().max(2), Quantity: z.int32().min(1).max(1000) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneIMEI: t.procedure
    .input(z.object({ Quantity: z.int32().min(1).max(1000) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPhoneValidate: t.procedure
    .input(
      z.object({ telephone: z.string().max(25), CountryCode: z.string().max(2).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSocialNumber: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSocialNumber: t.procedure
    .input(
      z.object({
        idType: IdTypeSchema,
        country: z.string().min(1).max(2),
        number: z.string().min(1).max(100),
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
      z.object({
        loremType: LoremTypeSchema,
        type: TextTypeSchema,
        number: z.int32().min(1).max(2147483647),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTextPassword: t.procedure
    .input(
      z.object({
        length: z.int32().min(3).max(250),
        hasDigits: z.boolean(),
        hasUppercase: z.boolean(),
        hasSpecial: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextReview: t.procedure
    .input(z.object({ product: z.string().max(50), quantity: z.int32().min(1).max(500) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTextTransform: t.procedure
    .input(
      z.object({
        textActionType: TextActionTypeSchema,
        caseType: CaseTypeSchema.exactOptional(),
        find: z.string().exactOptional(),
        replace: z.string().exactOptional(),
        text: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
