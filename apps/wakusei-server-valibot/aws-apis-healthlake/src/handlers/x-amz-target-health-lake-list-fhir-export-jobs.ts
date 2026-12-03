import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DatastoreId: v.intersect([
        DatastoreIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to the export job with the specified Data Store ID. ',
          ),
        ),
      ]),
      JobName: v.optional(
        v.intersect([
          JobNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' This parameter limits the response to the export job with the specified job name. ',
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
              ' This parameter limits the response to the export jobs with the specified job status. ',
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
              ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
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
              ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListFHIRExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
