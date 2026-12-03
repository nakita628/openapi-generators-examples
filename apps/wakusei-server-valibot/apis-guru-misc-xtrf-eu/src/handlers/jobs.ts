import { os } from '@orpc/server'
import * as v from 'valibot'

export const getJobsJobId = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}',
    tags: ['Jobs (Classic)'],
    summary: 'Returns job details by jobId.',
    description: 'Returns job details by jobId.',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsJobIdDates = os
  .route({
    method: 'PUT',
    path: '/jobs/{jobId}/dates',
    tags: ['Jobs (Classic)'],
    summary: 'Updates dates of a given job.',
    description: 'Updates dates of a given job.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobIdFiles = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}/files',
    tags: ['Jobs (Classic)'],
    summary: 'Returns list of input and output files of a job.',
    description: 'Returns list of input and output files of a job.',
    successDescription: 'Success',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsJobIdFilesOutput = os
  .route({
    method: 'POST',
    path: '/jobs/{jobId}/files/output',
    tags: ['Jobs (Classic)'],
    successStatus: 201,
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}/files/{fileId}',
    tags: ['Jobs (Classic)'],
    summary: 'Returns file metadata.',
    description: 'Returns file metadata.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.string(),
      fileId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsJobIdInstructions = os
  .route({
    method: 'PUT',
    path: '/jobs/{jobId}/instructions',
    tags: ['Jobs (Classic)'],
    summary: 'Updates instructions for a job.',
    description: 'Updates instructions for a job.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsJobIdStatus = os
  .route({
    method: 'PUT',
    path: '/jobs/{jobId}/status',
    tags: ['Jobs (Classic)'],
    summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
    description:
      'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.string(),
      externalId: v.optional(v.string()),
      status: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsJobIdVendor = os
  .route({
    method: 'PUT',
    path: '/jobs/{jobId}/vendor',
    tags: ['Jobs (Classic)'],
    summary: 'Assigns vendor to a job in a project.',
    description: 'Assigns vendor to a job in a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
