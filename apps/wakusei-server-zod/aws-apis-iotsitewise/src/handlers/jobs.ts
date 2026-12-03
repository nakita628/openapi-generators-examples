import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BucketSchema,
  CreateBulkImportJobResponseSchema,
  DescribeBulkImportJobResponseSchema,
  FileFormatSchema,
  FileSchema,
  ListBulkImportJobsResponseSchema,
  StringSchema,
} from '../components'

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    description:
      'Retrieves a paginated list of bulk import job requests. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/ListBulkImportJobs.html">List bulk import jobs (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(4096)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      filter: z
        .enum([
          'ALL',
          'PENDING',
          'RUNNING',
          'CANCELLED',
          'FAILED',
          'COMPLETED_WITH_FAILURES',
          'COMPLETED',
        ])
        .exactOptional(),
    }),
  )
  .output(ListBulkImportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    description:
      '<p>Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/CreateBulkImportJob.html">Create a bulk import job (CLI)</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <important> <p>You must enable IoT SiteWise to export data to Amazon S3 before you create a bulk import job. For more information about how to configure storage settings, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_PutStorageConfiguration.html">PutStorageConfiguration</a>.</p> </important>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      jobName: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The unique name that helps identify the job request.' }),
      jobRoleArn: z
        .string()
        .regex(/.*/)
        .min(1)
        .max(1600)
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
        }),
      files: z
        .array(FileSchema)
        .meta({
          description: 'The files in the specified Amazon S3 bucket that contain your data.',
        }),
      errorReportLocation: z
        .object({
          bucket: z
            .intersection(
              BucketSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
                }),
            )
            .exactOptional(),
          prefix: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The Amazon S3 destination where errors associated with the job creation request are saved.',
        }),
      jobConfiguration: z
        .object({
          fileFormat: z
            .intersection(
              FileFormatSchema,
              z.any().meta({ description: 'The file format of the data in Amazon S3.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
        }),
    }),
  )
  .output(CreateBulkImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobId = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}',
    description:
      'Retrieves information about a bulk import job request. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/DescribeBulkImportJob.html">Describe a bulk import job (CLI)</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      jobId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
    }),
  )
  .output(DescribeBulkImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
