import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter?': type(
        "'ALL' | 'PENDING' | 'RUNNING' | 'CANCELLED' | 'FAILED' | 'COMPLETED_WITH_FAILURES' | 'COMPLETED'",
      ),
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
    type({
      jobName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The unique name that helps identify the job request.'),
      jobRoleArn: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
        ),
      files: type(FileSchema)
        .array()
        .describe('The files in the specified Amazon S3 bucket that contain your data.'),
      errorReportLocation: type({
        'bucket?': type(BucketSchema).and(
          type('unknown').describe(
            'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
          ),
        ),
        'prefix?': type(StringSchema).and(
          type('unknown').describe(
            'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
          ),
        ),
      }).describe(
        'The Amazon S3 destination where errors associated with the job creation request are saved.',
      ),
      jobConfiguration: type({
        'fileFormat?': type(FileFormatSchema).and(
          type('unknown').describe('The file format of the data in Amazon S3.'),
        ),
      }).describe(
        'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      ),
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
    type({
      jobId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    }),
  )
  .output(DescribeBulkImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
