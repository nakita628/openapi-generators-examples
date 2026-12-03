import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChargeLanguageCombinationDTOSchema,
  ClassicPeopleDTOSchema,
  CommonLanguageCombinationDTOSchema,
  CustomFieldDTOSchema,
  FileDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  TaskFinanceDTOSchema,
  TaskJobsDTOSchema,
} from '../components'

const t = initTRPC.create()

export const quotesRouter = t.router({
  getQuotesIds: t.procedure
    .input(
      z.object({
        updatedSince: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteId: t.procedure
    .input(z.object({ quoteId: z.string(), embed: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotesQuoteId: t.procedure.input(z.object({ quoteId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotesQuoteIdConfirmationSend: t.procedure
    .input(z.object({ quoteId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdCustomFields: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putQuotesQuoteIdCustomFields: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        customFields: z.array(CustomFieldDTOSchema).exactOptional(),
        empty: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdDates: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuotesQuoteIdFinance: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotesQuoteIdFinancePayables: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        calculationUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        catLogFile: FileDTOSchema.exactOptional(),
        currencyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        description: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ignoreMinimumCharge: z.boolean().exactOptional(),
        invoiceId: z.string().exactOptional(),
        jobId: z.object({}).exactOptional(),
        jobTypeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
        languageCombinationIdNumber: z.string().exactOptional(),
        minimumCharge: z.number().exactOptional(),
        quantity: z.number().exactOptional(),
        rate: z.number().exactOptional(),
        rateOrigin: z
          .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
          .exactOptional(),
        total: z.number().exactOptional(),
        type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIdFinancePayablesPayableId: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        payableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        calculationUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        currencyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        description: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ignoreMinimumCharge: z.boolean().exactOptional(),
        invoiceId: z.string().exactOptional(),
        jobId: z.object({}).exactOptional(),
        jobTypeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
        languageCombinationIdNumber: z.string().exactOptional(),
        minimumCharge: z.number().exactOptional(),
        quantity: z.number().exactOptional(),
        rate: z.number().exactOptional(),
        rateOrigin: z
          .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
          .exactOptional(),
        total: z.number().exactOptional(),
        type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotesQuoteIdFinancePayablesPayableId: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        payableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdFinanceReceivables: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        calculationUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        catLogFile: FileDTOSchema.exactOptional(),
        currencyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        description: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ignoreMinimumCharge: z.boolean().exactOptional(),
        invoiceId: z.string().exactOptional(),
        jobTypeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
        languageCombinationIdNumber: z.string().exactOptional(),
        minimumCharge: z.number().exactOptional(),
        quantity: z.number().exactOptional(),
        rate: z.number().exactOptional(),
        rateOrigin: z
          .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
          .exactOptional(),
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        total: z.number().exactOptional(),
        type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        receivableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        calculationUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        currencyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        description: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ignoreMinimumCharge: z.boolean().exactOptional(),
        invoiceId: z.string().exactOptional(),
        jobTypeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
        languageCombinationIdNumber: z.string().exactOptional(),
        minimumCharge: z.number().exactOptional(),
        quantity: z.number().exactOptional(),
        rate: z.number().exactOptional(),
        rateOrigin: z
          .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
          .exactOptional(),
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        total: z.number().exactOptional(),
        type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        receivableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdInstructions: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putQuotesQuoteIdInstructions: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        forProvider: z.string().exactOptional(),
        fromCustomer: z.string().exactOptional(),
        internal: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        paymentNoteForCustomer: z.string().exactOptional(),
        paymentNoteForVendor: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdLanguageCombinations: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        sourceLanguageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        targetLanguageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdStart: t.procedure.input(z.object({ quoteId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotesQuoteIdTasks: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        clientTaskPONumber: z
          .string()
          .meta({ description: 'client task PO number' })
          .exactOptional(),
        customFields: z
          .object({
            customFields: z.array(CustomFieldDTOSchema).exactOptional(),
            empty: z.boolean().exactOptional(),
          })
          .exactOptional(),
        dates: ProjectDatesDTOSchema.exactOptional(),
        finance: TaskFinanceDTOSchema.exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'internal identifier' })
          .exactOptional(),
        idNumber: z.string().meta({ description: 'identifier' }).exactOptional(),
        instructions: InstructionsDTOSchema.exactOptional(),
        jobs: TaskJobsDTOSchema.exactOptional(),
        languageCombination: CommonLanguageCombinationDTOSchema.exactOptional(),
        name: z.string().meta({ description: 'name' }).exactOptional(),
        people: ClassicPeopleDTOSchema.exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: "project's internal identifier" })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
