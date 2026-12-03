import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DatastoreIdSchema,
  JobNameSchema,
  JobStatusSchema,
  ListFHIRExportJobsResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetHealthLakeListFHIRExportJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.ListFHIRExportJobs',
    description: ' Lists all FHIR export jobs associated with an account and their statuses. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
