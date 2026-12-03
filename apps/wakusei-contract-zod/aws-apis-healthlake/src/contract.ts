import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateFHIRDatastoreRequestSchema,
  CreateFHIRDatastoreResponseSchema,
  DatastoreFilterSchema,
  DatastoreIdSchema,
  DeleteFHIRDatastoreRequestSchema,
  DeleteFHIRDatastoreResponseSchema,
  DescribeFHIRDatastoreRequestSchema,
  DescribeFHIRDatastoreResponseSchema,
  DescribeFHIRExportJobRequestSchema,
  DescribeFHIRExportJobResponseSchema,
  DescribeFHIRImportJobRequestSchema,
  DescribeFHIRImportJobResponseSchema,
  JobNameSchema,
  JobStatusSchema,
  ListFHIRDatastoresResponseSchema,
  ListFHIRExportJobsResponseSchema,
  ListFHIRImportJobsResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  StartFHIRExportJobRequestSchema,
  StartFHIRExportJobResponseSchema,
  StartFHIRImportJobRequestSchema,
  StartFHIRImportJobResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TimestampSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetHealthLakeCreateFHIRDatastore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.CreateFHIRDatastore',
      description: 'Creates a Data Store that can ingest and export FHIR formatted data.',
      successDescription: 'Success',
    })
    .input(CreateFHIRDatastoreRequestSchema)
    .output(CreateFHIRDatastoreResponseSchema),
  postXAmzTargetHealthLakeDeleteFHIRDatastore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
      description: 'Deletes a Data Store. ',
      successDescription: 'Success',
    })
    .input(DeleteFHIRDatastoreRequestSchema)
    .output(DeleteFHIRDatastoreResponseSchema),
  postXAmzTargetHealthLakeDescribeFHIRDatastore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
      description:
        'Gets the properties associated with the FHIR Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.',
      successDescription: 'Success',
    })
    .input(DescribeFHIRDatastoreRequestSchema)
    .output(DescribeFHIRDatastoreResponseSchema),
  postXAmzTargetHealthLakeDescribeFHIRExportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
      description:
        'Displays the properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
      successDescription: 'Success',
    })
    .input(DescribeFHIRExportJobRequestSchema)
    .output(DescribeFHIRExportJobResponseSchema),
  postXAmzTargetHealthLakeDescribeFHIRImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.DescribeFHIRImportJob',
      description:
        'Displays the properties of a FHIR import job, including the ID, ARN, name, and the status of the job. ',
      successDescription: 'Success',
    })
    .input(DescribeFHIRImportJobRequestSchema)
    .output(DescribeFHIRImportJobResponseSchema),
  postXAmzTargetHealthLakeListFHIRDatastores: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.ListFHIRDatastores',
      description:
        'Lists all FHIR Data Stores that are in the user’s account, regardless of Data Store status.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DatastoreFilterSchema,
            z
              .any()
              .meta({
                description: 'Lists all filters associated with a FHIR Data Store request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFHIRDatastoresResponseSchema),
  postXAmzTargetHealthLakeListFHIRExportJobs: oc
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
    .output(ListFHIRExportJobsResponseSchema),
  postXAmzTargetHealthLakeListFHIRImportJobs: oc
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
    .output(ListFHIRImportJobsResponseSchema),
  postXAmzTargetHealthLakeListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.ListTagsForResource',
      description: ' Returns a list of all existing tags associated with a Data Store. ',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetHealthLakeStartFHIRExportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.StartFHIRExportJob',
      description: 'Begins a FHIR export job.',
      successDescription: 'Success',
    })
    .input(StartFHIRExportJobRequestSchema)
    .output(StartFHIRExportJobResponseSchema),
  postXAmzTargetHealthLakeStartFHIRImportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.StartFHIRImportJob',
      description: 'Begins a FHIR Import job.',
      successDescription: 'Success',
    })
    .input(StartFHIRImportJobRequestSchema)
    .output(StartFHIRImportJobResponseSchema),
  postXAmzTargetHealthLakeTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.TagResource',
      description: ' Adds a user specifed key and value tag to a Data Store. ',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetHealthLakeUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=HealthLake.UntagResource',
      description: ' Removes tags from a Data Store. ',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
}
