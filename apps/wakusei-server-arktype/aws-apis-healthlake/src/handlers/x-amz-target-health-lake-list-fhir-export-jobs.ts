import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      DatastoreId: type(DatastoreIdSchema).and(
        type('unknown').describe(
          ' This parameter limits the response to the export job with the specified Data Store ID. ',
        ),
      ),
      'JobName?': type(JobNameSchema).and(
        type('unknown').describe(
          ' This parameter limits the response to the export job with the specified job name. ',
        ),
      ),
      'JobStatus?': type(JobStatusSchema).and(
        type('unknown').describe(
          ' This parameter limits the response to the export jobs with the specified job status. ',
        ),
      ),
      'SubmittedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
        ),
      ),
      'SubmittedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
        ),
      ),
    }),
  )
  .output(ListFHIRExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
