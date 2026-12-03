import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileMetadataDTOSchema, JobFilesDTOSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsJobId: t.procedure.input(v.object({ jobId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsJobIdDates: t.procedure
    .input(
      v.object({
        jobId: v.string(),
        actualEndDate: v.optional(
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
        actualStartDate: v.optional(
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
        deadline: v.optional(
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
        startDate: v.optional(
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
  getJobsJobIdFiles: t.procedure
    .input(v.object({ jobId: v.string() }))
    .output(JobFilesDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsJobIdFilesOutput: t.procedure
    .input(
      v.object({
        jobId: v.string(),
        category: v.optional(
          v.pipe(
            v.picklist(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE']),
            v.description('file category'),
          ),
        ),
        content: v.optional(v.string()),
        name: v.optional(v.string()),
        token: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobIdFilesFileId: t.procedure
    .input(
      v.object({
        jobId: v.string(),
        fileId: v.pipe(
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
    .output(FileMetadataDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsJobIdInstructions: t.procedure
    .input(
      v.object({
        jobId: v.string(),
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
  putJobsJobIdStatus: t.procedure
    .input(
      v.object({
        jobId: v.string(),
        externalId: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsJobIdVendor: t.procedure
    .input(
      v.object({
        jobId: v.string(),
        recalculateRates: v.optional(v.boolean()),
        vendorPriceProfileId: v.optional(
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
})
