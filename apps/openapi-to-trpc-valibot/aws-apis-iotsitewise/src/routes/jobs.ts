import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          filter: v.picklist([
            'ALL',
            'PENDING',
            'RUNNING',
            'CANCELLED',
            'FAILED',
            'COMPLETED_WITH_FAILURES',
            'COMPLETED',
          ]),
        }),
      ),
    )
    .output(ListBulkImportJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
