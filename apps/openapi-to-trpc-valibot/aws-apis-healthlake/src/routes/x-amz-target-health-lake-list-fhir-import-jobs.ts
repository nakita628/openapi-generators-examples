import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DatastoreIdSchema,
  JobNameSchema,
  JobStatusSchema,
  ListFHIRImportJobsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeListFHIRImportJobsRouter = t.router({
  postXAmzTargetHealthLakeListFHIRImportJobs: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DatastoreId: v.intersect([
          DatastoreIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' This parameter limits the response to the import job with the specified Data Store ID. ',
            ),
          ),
        ]),
        JobName: v.optional(
          v.intersect([
            JobNameSchema,
            v.pipe(
              v.any(),
              v.description(
                ' This parameter limits the response to the import job with the specified job name. ',
              ),
            ),
          ]),
        ),
        JobStatus: v.optional(
          v.intersect([
            JobStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                ' This parameter limits the response to the import job with the specified job status. ',
              ),
            ),
          ]),
        ),
        SubmittedBefore: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' This parameter limits the response to FHIR import jobs submitted before a user specified date. ',
              ),
            ),
          ]),
        ),
        SubmittedAfter: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' This parameter limits the response to FHIR import jobs submitted after a user specified date. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListFHIRImportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
