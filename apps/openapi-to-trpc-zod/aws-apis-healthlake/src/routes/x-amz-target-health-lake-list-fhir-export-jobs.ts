import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DatastoreIdSchema,
  JobNameSchema,
  JobStatusSchema,
  ListFHIRExportJobsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeListFHIRExportJobsRouter = t.router({
  postXAmzTargetHealthLakeListFHIRExportJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DatastoreId: z.intersection(
          DatastoreIdSchema,
          z
            .any()
            .meta({
              description:
                ' This parameter limits the response to the export job with the specified Data Store ID. ',
            }),
        ),
        JobName: z
          .intersection(
            JobNameSchema,
            z
              .any()
              .meta({
                description:
                  ' This parameter limits the response to the export job with the specified job name. ',
              }),
          )
          .exactOptional(),
        JobStatus: z
          .intersection(
            JobStatusSchema,
            z
              .any()
              .meta({
                description:
                  ' This parameter limits the response to the export jobs with the specified job status. ',
              }),
          )
          .exactOptional(),
        SubmittedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
              }),
          )
          .exactOptional(),
        SubmittedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFHIRExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
