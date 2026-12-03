import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DatastoreIdSchema,
  JobNameSchema,
  JobStatusSchema,
  ListFHIRImportJobsResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetHealthLakeListFHIRImportJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.ListFHIRImportJobs',
    description: ' Lists all FHIR import jobs associated with an account and their statuses. ',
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
              ' This parameter limits the response to the import job with the specified Data Store ID. ',
          }),
      ),
      JobName: z
        .intersection(
          JobNameSchema,
          z
            .any()
            .meta({
              description:
                ' This parameter limits the response to the import job with the specified job name. ',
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
                ' This parameter limits the response to the import job with the specified job status. ',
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
                ' This parameter limits the response to FHIR import jobs submitted before a user specified date. ',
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
                ' This parameter limits the response to FHIR import jobs submitted after a user specified date. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFHIRImportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
