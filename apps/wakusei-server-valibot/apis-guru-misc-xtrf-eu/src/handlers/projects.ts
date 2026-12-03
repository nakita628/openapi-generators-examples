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
  TaskFileDTOSchema,
  TimeDTOSchema,
} from '../components'

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    tags: ['Projects (Classic)'],
    summary: 'Creates a new Classic Project.',
    description:
      'Creates a new Classic Project. If the specified service ID refers to Smart Project, 400 Bad Request is returned instead.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsFilesFileIdDownload = os
  .route({
    method: 'GET',
    path: '/projects/files/{fileId}/download',
    tags: ['Projects (Classic)'],
    summary: 'Downloads a file.',
    description: 'Downloads a file.',
  })
  .input(v.object({ fileId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIds = os
  .route({
    method: 'GET',
    path: '/projects/ids',
    tags: ['Projects (Classic)'],
    summary: "Returns projects' internal identifiers.",
    description: "Returns projects' internal identifiers.",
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

export const getProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}',
    tags: ['Projects (Classic)'],
    summary: 'Returns project details.',
    description:
      'Returns project details. If the specified project ID refers to Smart Project, 400 Bad Request is returned instead.',
  })
  .input(v.object({ projectId: v.string(), embed: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}',
    tags: ['Projects (Classic)'],
    summary: 'Removes a project.',
    description: 'Removes a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdContacts = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/contacts',
    tags: ['Projects (Classic)'],
    summary: 'Returns contacts of a given project.',
    description: 'Returns contacts of a given project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdContacts = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/contacts',
    tags: ['Projects (Classic)'],
    summary: 'Updates contacts of a given project.',
    description: 'Updates contacts of a given project.',
  })
  .input(
    v.object({
      projectId: v.string(),
      additionalIds: v.optional(
        v.pipe(
          v.array(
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
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      primaryId: v.optional(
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
      sendBackToId: v.optional(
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

export const getProjectsProjectIdCustomFields = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/customFields',
    tags: ['Projects (Classic)'],
    summary: 'Returns custom fields of a given project.',
    description: 'Returns custom fields of a given project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdCustomFields = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/customFields',
    tags: ['Projects (Classic)'],
    summary: 'Updates custom fields of a given project.',
    description: 'Updates custom fields of a given project.',
  })
  .input(
    v.object({
      projectId: v.string(),
      customFields: v.optional(v.array(CustomFieldDTOSchema)),
      empty: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdDates = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/dates',
    tags: ['Projects (Classic)'],
    summary: 'Returns dates of a given project.',
    description: 'Returns dates of a given project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdDates = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/dates',
    tags: ['Projects (Classic)'],
    summary: 'Updates dates of a given project.',
    description: 'Updates dates of a given project.',
  })
  .input(
    v.object({
      projectId: v.string(),
      actualDeliveryDate: v.optional(TimeDTOSchema),
      actualStartDate: v.optional(TimeDTOSchema),
      deadline: v.optional(TimeDTOSchema),
      startDate: v.optional(TimeDTOSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdFinance = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/finance',
    tags: ['Projects (Classic)'],
    summary: 'Returns finance of a given project.',
    description: 'Returns finance of a given project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdFinancePayables = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/finance/payables',
    tags: ['Projects (Classic)'],
    summary: 'Adds a payable to a project.',
    description: 'Adds a payable to a project.',
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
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

export const putProjectsProjectIdFinancePayablesPayableId = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/finance/payables/{payableId}',
    tags: ['Projects (Classic)'],
    summary: 'Updates a payable.',
    description: 'Updates a payable.',
  })
  .input(
    v.object({
      projectId: v.string(),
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

export const deleteProjectsProjectIdFinancePayablesPayableId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/finance/payables/{payableId}',
    tags: ['Projects (Classic)'],
    summary: 'Deletes a payable.',
    description: 'Deletes a payable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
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

export const postProjectsProjectIdFinanceReceivables = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/finance/receivables',
    tags: ['Projects (Classic)'],
    summary: 'Adds a receivable to a project.',
    description: 'Adds a receivable to a project.',
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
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

export const putProjectsProjectIdFinanceReceivablesReceivableId = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/finance/receivables/{receivableId}',
    tags: ['Projects (Classic)'],
    summary: 'Updates a receivable.',
    description: 'Updates a receivable.',
  })
  .input(
    v.object({
      projectId: v.string(),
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

export const deleteProjectsProjectIdFinanceReceivablesReceivableId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/finance/receivables/{receivableId}',
    tags: ['Projects (Classic)'],
    summary: 'Deletes a receivable.',
    description: 'Deletes a receivable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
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

export const getProjectsProjectIdInstructions = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/instructions',
    tags: ['Projects (Classic)'],
    summary: 'Returns instructions of a given project.',
    description: 'Returns instructions of a given project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdInstructions = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/instructions',
    tags: ['Projects (Classic)'],
    summary: 'Updates instructions of a given project.',
    description: 'Updates instructions of a given project.',
  })
  .input(
    v.object({
      projectId: v.string(),
      forProvider: v.optional(v.string()),
      fromCustomer: v.optional(v.string()),
      internal: v.optional(v.string()),
      notes: v.optional(v.string()),
      paymentNoteForCustomer: v.optional(v.string()),
      paymentNoteForVendor: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdLanguageCombinations = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/languageCombinations',
    tags: ['Projects (Classic)'],
    summary: 'Creates a new language combination for a given project without creating a task.',
    description: 'Creates a new language combination for a given project without creating a task.',
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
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

export const postProjectsProjectIdTasks = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/tasks',
    tags: ['Projects (Classic)'],
    summary: 'Creates a new task for a given project.',
    description:
      'Creates a new task for a given project.<p>\n  Required fields:\n  <ul>\n    <li>languageCombination</li>\n    <li>specializationId</li>\n    <li>workflowId</li>\n  </ul>\n</p>\n',
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
      clientTaskPONumber: v.optional(v.pipe(v.string(), v.description('client task PO number'))),
      dates: v.optional(ProjectDatesDTOSchema),
      files: v.optional(v.pipe(v.array(TaskFileDTOSchema), v.description('files'))),
      instructions: v.optional(InstructionsDTOSchema),
      languageCombination: v.optional(CommonLanguageCombinationDTOSchema),
      name: v.optional(v.pipe(v.string(), v.description('name'))),
      people: v.optional(ClassicPeopleDTOSchema),
      specializationId: v.optional(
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
          v.description('specialization'),
        ),
      ),
      workflowId: v.optional(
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
          v.description('workflow'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
