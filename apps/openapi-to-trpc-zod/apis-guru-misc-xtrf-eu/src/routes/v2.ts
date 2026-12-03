import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChargeLanguageCombinationDTOSchema,
  FileCategorizationDtoSchema,
  FileDTOSchema,
  FileLinkCategorizationDtoSchema,
  FilesDtoSchema,
  LanguageCombinationDtoSchema,
  ProjectCreateDTOSchema,
  ProjectDTOv2Schema,
  QuoteCreateDTOSchema,
  QuoteDTOv2Schema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2JobsForExternalId: t.procedure
    .input(
      z.object({
        externalProjectId: z.string().exactOptional(),
        externalId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobId: t.procedure.input(z.object({ jobId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2JobsJobIdDates: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        actualEndDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        actualStartDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        deadline: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2JobsJobIdFilesAddExternalLink: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        category: z.string().exactOptional(),
        externalInfo: z.record(z.string(), z.string()).exactOptional(),
        filename: z.string().exactOptional(),
        languageCombinationIds: z.array(LanguageCombinationDtoSchema).exactOptional(),
        languageIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobIdFilesDelivered: t.procedure.input(z.object({ jobId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2JobsJobIdFilesDeliveredAdd: t.procedure
    .input(
      z.object({ jobId: z.string(), files: z.array(FileCategorizationDtoSchema).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2JobsJobIdFilesDeliveredAddLink: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        fileLinks: z.array(FileLinkCategorizationDtoSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2JobsJobIdFilesDeliveredUpload: t.procedure
    .input(z.object({ jobId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobIdFilesSharedReferenceFiles: t.procedure
    .input(z.object({ jobId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdFilesSharedReferenceFilesShare: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        files: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobIdFilesSharedWorkFiles: t.procedure
    .input(z.object({ jobId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdFilesSharedWorkFilesShare: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        files: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdFilesStopSharing: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        files: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdInstructions: t.procedure
    .input(z.object({ jobId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdStatus: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        externalId: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdVendor: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        vendorPriceProfileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Projects: t.procedure
    .input(ProjectCreateDTOSchema)
    .output(ProjectDTOv2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsFilesArchive: t.procedure.input(FilesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ProjectsFilesFileId: t.procedure.input(z.object({ fileId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ProjectsFilesFileIdDownloadFileName: t.procedure
    .input(z.object({ fileId: z.string(), fileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsForExternalIdExternalProjectId: t.procedure
    .input(z.object({ externalProjectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectId: t.procedure.input(z.object({ projectId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2ProjectsProjectIdAddJob: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdCatToolProject: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdClientContacts: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientContacts: t.procedure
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientDeadline: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        value: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientNotes: t.procedure
    .input(z.object({ projectId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientReferenceNumber: t.procedure
    .input(z.object({ projectId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdCustomFields: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdCustomFieldsKey: t.procedure
    .input(
      z.object({ projectId: z.string(), key: z.string(), value: z.object({}).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdFiles: t.procedure.input(z.object({ projectId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2ProjectsProjectIdFilesAdd: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        files: z.array(FileCategorizationDtoSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFilesAddExternalLink: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        category: z.string().exactOptional(),
        externalInfo: z.record(z.string(), z.string()).exactOptional(),
        filename: z.string().exactOptional(),
        languageCombinationIds: z.array(LanguageCombinationDtoSchema).exactOptional(),
        languageIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFilesAddLink: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        fileLinks: z.array(FileLinkCategorizationDtoSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdFilesDeliverable: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFilesUpload: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdFinance: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFinancePayables: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdFinancePayablesPayableId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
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
  deleteV2ProjectsProjectIdFinancePayablesPayableId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        payableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFinanceReceivables: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdFinanceReceivablesReceivableId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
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
  deleteV2ProjectsProjectIdFinanceReceivablesReceivableId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        receivableId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdInternalNotes: t.procedure
    .input(z.object({ projectId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdJobs: t.procedure.input(z.object({ projectId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2ProjectsProjectIdOrderDate: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        value: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdProcess: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdSourceLanguage: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        sourceLanguageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdSpecialization: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        specializationId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdStatus: t.procedure
    .input(z.object({ projectId: z.string(), status: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdTargetLanguages: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        targetLanguageIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdVendorInstructions: t.procedure
    .input(z.object({ projectId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdVolume: t.procedure
    .input(z.object({ projectId: z.string(), value: z.number().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Quotes: t.procedure
    .input(QuoteCreateDTOSchema)
    .output(QuoteDTOv2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QuotesFilesArchive: t.procedure.input(FilesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2QuotesFilesFileId: t.procedure.input(z.object({ fileId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2QuotesFilesFileIdDownloadFileName: t.procedure
    .input(z.object({ fileId: z.string(), fileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteId: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2QuotesQuoteIdBusinessDays: t.procedure
    .input(z.object({ quoteId: z.string(), body: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdClientContacts: t.procedure
    .input(z.object({ quoteId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdClientContacts: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdClientNotes: t.procedure
    .input(z.object({ quoteId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdClientReferenceNumber: t.procedure
    .input(z.object({ quoteId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdCustomFields: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2QuotesQuoteIdCustomFieldsKey: t.procedure
    .input(z.object({ quoteId: z.string(), key: z.string(), value: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdExpectedDeliveryDate: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        value: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdFiles: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2QuotesQuoteIdFilesAdd: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        value: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QuotesQuoteIdFilesUpload: t.procedure
    .input(z.object({ quoteId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdFinance: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2QuotesQuoteIdFinancePayables: t.procedure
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
  putV2QuotesQuoteIdFinancePayablesPayableId: t.procedure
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
  deleteV2QuotesQuoteIdFinancePayablesPayableId: t.procedure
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
  postV2QuotesQuoteIdFinanceReceivables: t.procedure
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
  putV2QuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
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
  deleteV2QuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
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
  putV2QuotesQuoteIdInternalNotes: t.procedure
    .input(z.object({ quoteId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdJobs: t.procedure.input(z.object({ quoteId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2QuotesQuoteIdQuoteExpiry: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        value: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdSourceLanguage: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        sourceLanguageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdSpecialization: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        specializationId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdStatus: t.procedure
    .input(z.object({ quoteId: z.string(), status: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdTargetLanguages: t.procedure
    .input(
      z.object({
        quoteId: z.string(),
        targetLanguageIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdVendorInstructions: t.procedure
    .input(z.object({ quoteId: z.string(), value: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdVolume: t.procedure
    .input(z.object({ quoteId: z.string(), value: z.number().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
