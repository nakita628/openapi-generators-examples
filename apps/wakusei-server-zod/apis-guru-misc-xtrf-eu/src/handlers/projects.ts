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
  .input(z.object({ fileId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIds = os
  .route({
    method: 'GET',
    path: '/projects/ids',
    tags: ['Projects (Classic)'],
    summary: "Returns projects' internal identifiers.",
    description: "Returns projects' internal identifiers.",
  })
  .input(z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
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
  .input(z.object({ projectId: z.string(), embed: z.string().exactOptional() }))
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
  .input(z.object({ projectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdContacts = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/contacts',
    tags: ['Projects (Classic)'],
    summary: 'Returns contacts of a given project.',
    description: 'Returns contacts of a given project.',
  })
  .input(z.object({ projectId: z.string() }))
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
    z.object({
      projectId: z.string(),
      additionalIds: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      primaryId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      sendBackToId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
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
  .input(z.object({ projectId: z.string() }))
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
    z.object({
      projectId: z.string(),
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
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
  .input(z.object({ projectId: z.string() }))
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
    z.object({
      projectId: z.string(),
      actualDeliveryDate: TimeDTOSchema.exactOptional(),
      actualStartDate: TimeDTOSchema.exactOptional(),
      deadline: TimeDTOSchema.exactOptional(),
      startDate: TimeDTOSchema.exactOptional(),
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
  .input(z.object({ projectId: z.string() }))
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
    z.object({
      projectId: z.string(),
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

export const putProjectsProjectIdFinancePayablesPayableId = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/finance/payables/{payableId}',
    tags: ['Projects (Classic)'],
    summary: 'Updates a payable.',
    description: 'Updates a payable.',
  })
  .input(
    z.object({
      projectId: z.string(),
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
  .input(z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      projectId: z.string(),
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

export const putProjectsProjectIdFinanceReceivablesReceivableId = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/finance/receivables/{receivableId}',
    tags: ['Projects (Classic)'],
    summary: 'Updates a receivable.',
    description: 'Updates a receivable.',
  })
  .input(
    z.object({
      projectId: z.string(),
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
  .input(z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdInstructions = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/instructions',
    tags: ['Projects (Classic)'],
    summary: 'Returns instructions of a given project.',
    description: 'Returns instructions of a given project.',
  })
  .input(z.object({ projectId: z.string() }))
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
    z.object({
      projectId: z.string(),
      forProvider: z.string().exactOptional(),
      fromCustomer: z.string().exactOptional(),
      internal: z.string().exactOptional(),
      notes: z.string().exactOptional(),
      paymentNoteForCustomer: z.string().exactOptional(),
      paymentNoteForVendor: z.string().exactOptional(),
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
    z.object({
      projectId: z.string(),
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
    z.object({
      projectId: z.string(),
      clientTaskPONumber: z.string().meta({ description: 'client task PO number' }).exactOptional(),
      dates: ProjectDatesDTOSchema.exactOptional(),
      files: z.array(TaskFileDTOSchema).meta({ description: 'files' }).exactOptional(),
      instructions: InstructionsDTOSchema.exactOptional(),
      languageCombination: CommonLanguageCombinationDTOSchema.exactOptional(),
      name: z.string().meta({ description: 'name' }).exactOptional(),
      people: ClassicPeopleDTOSchema.exactOptional(),
      specializationId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'specialization' })
        .exactOptional(),
      workflowId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'workflow' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
