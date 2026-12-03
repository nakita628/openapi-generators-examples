import { os } from '@orpc/server'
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

export const getQuotesIds = os
  .route({
    method: 'GET',
    path: '/quotes/ids',
    tags: ['Quotes (Classic)'],
    summary: "Returns quotes' internal identifiers.",
    description: "Returns quotes' internal identifiers.",
  })
  .input(z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteId = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}',
    tags: ['Quotes (Classic)'],
    summary: 'Returns quote details.',
    description:
      'Returns quote details. If the specified quote ID refers to Smart Quote, 400 Bad Request is returned instead.',
  })
  .input(z.object({ quoteId: z.string(), embed: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuotesQuoteId = os
  .route({
    method: 'DELETE',
    path: '/quotes/{quoteId}',
    tags: ['Quotes (Classic)'],
    summary: 'Removes a quote.',
    description: 'Removes a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ quoteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdConfirmationSend = os
  .route({
    method: 'POST',
    path: '/quotes/{quoteId}/confirmation/send',
    tags: ['Quotes (Classic)'],
    summary: 'Sends a quote for customer confirmation.',
    description:
      'Sends a quote for customer confirmation. Quote status is changed to SENT and a document is sent to the customer.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ quoteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdCustomFields = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}/customFields',
    tags: ['Quotes (Classic)'],
    summary: 'Returns custom fields of a given quote.',
    description: 'Returns custom fields of a given quote.',
  })
  .input(z.object({ quoteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotesQuoteIdCustomFields = os
  .route({
    method: 'PUT',
    path: '/quotes/{quoteId}/customFields',
    tags: ['Quotes (Classic)'],
    summary: 'Updates custom fields of a given quote.',
    description: 'Updates custom fields of a given quote.',
  })
  .input(
    z.object({
      quoteId: z.string(),
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdDates = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}/dates',
    tags: ['Quotes (Classic)'],
    summary: 'Returns dates of a given quote.',
    description: 'Returns dates of a given quote.',
  })
  .input(z.object({ quoteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdFinance = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}/finance',
    tags: ['Quotes (Classic)'],
    summary: 'Returns finance of a given quote.',
    description: 'Returns finance of a given quote.',
  })
  .input(z.object({ quoteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdFinancePayables = os
  .route({
    method: 'POST',
    path: '/quotes/{quoteId}/finance/payables',
    tags: ['Quotes (Classic)'],
    summary: 'Adds a payable.',
    description: 'Adds a payable.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotesQuoteIdFinancePayablesPayableId = os
  .route({
    method: 'PUT',
    path: '/quotes/{quoteId}/finance/payables/{payableId}',
    tags: ['Quotes (Classic)'],
    summary: 'Updates a payable.',
    description: 'Updates a payable.',
  })
  .input(
    z.object({
      quoteId: z.string(),
      payableId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuotesQuoteIdFinancePayablesPayableId = os
  .route({
    method: 'DELETE',
    path: '/quotes/{quoteId}/finance/payables/{payableId}',
    tags: ['Quotes (Classic)'],
    summary: 'Deletes a payable.',
    description: 'Deletes a payable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdFinanceReceivables = os
  .route({
    method: 'POST',
    path: '/quotes/{quoteId}/finance/receivables',
    tags: ['Quotes (Classic)'],
    summary: 'Adds a receivable.',
    description: 'Adds a receivable.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotesQuoteIdFinanceReceivablesReceivableId = os
  .route({
    method: 'PUT',
    path: '/quotes/{quoteId}/finance/receivables/{receivableId}',
    tags: ['Quotes (Classic)'],
    summary: 'Updates a receivable.',
    description: 'Updates a receivable.',
  })
  .input(
    z.object({
      quoteId: z.string(),
      receivableId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuotesQuoteIdFinanceReceivablesReceivableId = os
  .route({
    method: 'DELETE',
    path: '/quotes/{quoteId}/finance/receivables/{receivableId}',
    tags: ['Quotes (Classic)'],
    summary: 'Deletes a receivable.',
    description: 'Deletes a receivable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdInstructions = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}/instructions',
    tags: ['Quotes (Classic)'],
    summary: 'Returns instructions of a given quote.',
    description: 'Returns instructions of a given quote.',
  })
  .input(z.object({ quoteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotesQuoteIdInstructions = os
  .route({
    method: 'PUT',
    path: '/quotes/{quoteId}/instructions',
    tags: ['Quotes (Classic)'],
    summary: 'Updates instructions of a given quote.',
    description: 'Updates instructions of a given quote.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdLanguageCombinations = os
  .route({
    method: 'POST',
    path: '/quotes/{quoteId}/languageCombinations',
    tags: ['Quotes (Classic)'],
    summary: 'Creates a new language combination for a given quote without creating a task.',
    description: 'Creates a new language combination for a given quote without creating a task.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdStart = os
  .route({
    method: 'POST',
    path: '/quotes/{quoteId}/start',
    tags: ['Quotes (Classic)'],
    summary: 'Starts a quote.',
    description: 'Starts a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ quoteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdTasks = os
  .route({
    method: 'POST',
    path: '/quotes/{quoteId}/tasks',
    tags: ['Quotes (Classic)'],
    summary: 'Creates a new task for a given quote.',
    description:
      'Creates a new task for a given quote. Required fields are presented in the example.',
    successStatus: 201,
  })
  .input(
    z.object({
      quoteId: z.string(),
      clientTaskPONumber: z.string().meta({ description: 'client task PO number' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
