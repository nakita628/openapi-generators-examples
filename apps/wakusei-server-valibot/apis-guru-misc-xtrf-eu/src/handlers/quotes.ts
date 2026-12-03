import { os } from '@orpc/server'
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

export const getQuotesIds = os
  .route({
    method: 'GET',
    path: '/quotes/ids',
    tags: ['Quotes (Classic)'],
    summary: "Returns quotes' internal identifiers.",
    description: "Returns quotes' internal identifiers.",
  })
  .input(
    v.object({
      updatedSince: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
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
  .input(v.object({ quoteId: v.string(), embed: v.optional(v.string()) }))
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
  .input(v.object({ quoteId: v.string() }))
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
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdCustomFields = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}/customFields',
    tags: ['Quotes (Classic)'],
    summary: 'Returns custom fields of a given quote.',
    description: 'Returns custom fields of a given quote.',
  })
  .input(v.object({ quoteId: v.string() }))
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
    v.object({
      quoteId: v.string(),
      customFields: v.optional(v.array(CustomFieldDTOSchema)),
      empty: v.optional(v.boolean()),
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
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdFinance = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}/finance',
    tags: ['Quotes (Classic)'],
    summary: 'Returns finance of a given quote.',
    description: 'Returns finance of a given quote.',
  })
  .input(v.object({ quoteId: v.string() }))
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
    v.object({
      quoteId: v.string(),
      payableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .input(
    v.object({
      quoteId: v.string(),
      payableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      quoteId: v.string(),
      receivableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .input(
    v.object({
      quoteId: v.string(),
      receivableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdInstructions = os
  .route({
    method: 'GET',
    path: '/quotes/{quoteId}/instructions',
    tags: ['Quotes (Classic)'],
    summary: 'Returns instructions of a given quote.',
    description: 'Returns instructions of a given quote.',
  })
  .input(v.object({ quoteId: v.string() }))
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
  .input(v.object({ quoteId: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
