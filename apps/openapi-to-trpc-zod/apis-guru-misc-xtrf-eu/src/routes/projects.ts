import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChargeLanguageCombinationDTOSchema,
  ClassicPeopleDTOSchema,
  ClassicProjectCreateDTOSchema,
  CommonLanguageCombinationDTOSchema,
  CustomFieldDTOSchema,
  FileDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  TaskFileDTOSchema,
  TimeDTOSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  postProjects: t.procedure.input(ClassicProjectCreateDTOSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsFilesFileIdDownload: t.procedure.input(z.object({ fileId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsIds: t.procedure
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
  getProjectsProjectId: t.procedure
    .input(z.object({ projectId: z.string(), embed: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure.input(z.object({ projectId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsProjectIdContacts: t.procedure.input(z.object({ projectId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putProjectsProjectIdContacts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdCustomFields: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdCustomFields: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        customFields: z.array(CustomFieldDTOSchema).exactOptional(),
        empty: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDates: t.procedure.input(z.object({ projectId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putProjectsProjectIdDates: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        actualDeliveryDate: TimeDTOSchema.exactOptional(),
        actualStartDate: TimeDTOSchema.exactOptional(),
        deadline: TimeDTOSchema.exactOptional(),
        startDate: TimeDTOSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdFinance: t.procedure.input(z.object({ projectId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjectsProjectIdFinancePayables: t.procedure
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
  putProjectsProjectIdFinancePayablesPayableId: t.procedure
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
  deleteProjectsProjectIdFinancePayablesPayableId: t.procedure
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
  postProjectsProjectIdFinanceReceivables: t.procedure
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
  putProjectsProjectIdFinanceReceivablesReceivableId: t.procedure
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
  deleteProjectsProjectIdFinanceReceivablesReceivableId: t.procedure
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
  getProjectsProjectIdInstructions: t.procedure
    .input(z.object({ projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdInstructions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdLanguageCombinations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTasks: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        clientTaskPONumber: z
          .string()
          .meta({ description: 'client task PO number' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
