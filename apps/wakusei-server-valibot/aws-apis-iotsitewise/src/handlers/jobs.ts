import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      filter: v.optional(
        v.picklist([
          'ALL',
          'PENDING',
          'RUNNING',
          'CANCELLED',
          'FAILED',
          'COMPLETED_WITH_FAILURES',
          'COMPLETED',
        ]),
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
    v.object({
      jobName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('The unique name that helps identify the job request.'),
      ),
      jobRoleArn: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
        ),
      ),
      files: v.pipe(
        v.array(FileSchema),
        v.description('The files in the specified Amazon S3 bucket that contain your data.'),
      ),
      errorReportLocation: v.pipe(
        v.partial(
          v.object({
            bucket: v.intersect([
              BucketSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
                ),
              ),
            ]),
            prefix: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The Amazon S3 destination where errors associated with the job creation request are saved.',
        ),
      ),
      jobConfiguration: v.pipe(
        v.partial(
          v.object({
            fileFormat: v.intersect([
              FileFormatSchema,
              v.pipe(v.any(), v.description('The file format of the data in Amazon S3.')),
            ]),
          }),
        ),
        v.description(
          'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
        ),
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
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
    }),
  )
  .output(DescribeBulkImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
