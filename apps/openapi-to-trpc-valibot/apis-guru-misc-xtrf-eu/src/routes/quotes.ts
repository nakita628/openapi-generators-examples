import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteId: t.procedure
    .input(v.object({ quoteId: v.string(), embed: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotesQuoteId: t.procedure.input(v.object({ quoteId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotesQuoteIdConfirmationSend: t.procedure
    .input(v.object({ quoteId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdCustomFields: t.procedure.input(v.object({ quoteId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putQuotesQuoteIdCustomFields: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        customFields: v.optional(v.array(CustomFieldDTOSchema)),
        empty: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdDates: t.procedure.input(v.object({ quoteId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuotesQuoteIdFinance: t.procedure.input(v.object({ quoteId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotesQuoteIdFinancePayables: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        calculationUnitId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        description: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIdFinancePayablesPayableId: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        currencyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        description: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobId: v.optional(v.object({})),
        jobTypeId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotesQuoteIdFinancePayablesPayableId: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdFinanceReceivables: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        calculationUnitId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        catLogFile: v.optional(FileDTOSchema),
        currencyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        description: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        calculationUnitId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        currencyId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        description: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ignoreMinimumCharge: v.optional(v.boolean()),
        invoiceId: v.optional(v.string()),
        jobTypeId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
        languageCombinationIdNumber: v.optional(v.string()),
        minimumCharge: v.optional(v.number()),
        quantity: v.optional(v.number()),
        rate: v.optional(v.number()),
        rateOrigin: v.optional(
          v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
        ),
        taskId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        total: v.optional(v.number()),
        type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdInstructions: t.procedure.input(v.object({ quoteId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putQuotesQuoteIdInstructions: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        forProvider: v.optional(v.string()),
        fromCustomer: v.optional(v.string()),
        internal: v.optional(v.string()),
        notes: v.optional(v.string()),
        paymentNoteForCustomer: v.optional(v.string()),
        paymentNoteForVendor: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdLanguageCombinations: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        sourceLanguageId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        targetLanguageId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdStart: t.procedure.input(v.object({ quoteId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuotesQuoteIdTasks: t.procedure
    .input(
      v.object({
        quoteId: v.string(),
        clientTaskPONumber: v.optional(v.pipe(v.string(), v.description('client task PO number'))),
        customFields: v.optional(
          v.partial(v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() })),
        ),
        dates: v.optional(ProjectDatesDTOSchema),
        finance: v.optional(TaskFinanceDTOSchema),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('internal identifier'),
          ),
        ),
        idNumber: v.optional(v.pipe(v.string(), v.description('identifier'))),
        instructions: v.optional(InstructionsDTOSchema),
        jobs: v.optional(TaskJobsDTOSchema),
        languageCombination: v.optional(CommonLanguageCombinationDTOSchema),
        name: v.optional(v.pipe(v.string(), v.description('name'))),
        people: v.optional(ClassicPeopleDTOSchema),
        projectId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description("project's internal identifier"),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
