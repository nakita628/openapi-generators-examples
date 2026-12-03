import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileMetadataDTOSchema, JobFilesDTOSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsJobId: t.procedure.input(z.object({ jobId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsJobIdDates: t.procedure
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
  getJobsJobIdFiles: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(JobFilesDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsJobIdFilesOutput: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        category: z
          .enum(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE'])
          .meta({ description: 'file category' })
          .exactOptional(),
        content: z.string().exactOptional(),
        name: z.string().exactOptional(),
        token: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobIdFilesFileId: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(FileMetadataDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsJobIdInstructions: t.procedure
    .input(
      z.object({
        jobId: z.string(),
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
  putJobsJobIdStatus: t.procedure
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
  putJobsJobIdVendor: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        recalculateRates: z.boolean().exactOptional(),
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
})
