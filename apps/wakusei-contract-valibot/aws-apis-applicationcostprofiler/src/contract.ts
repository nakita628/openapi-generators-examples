import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  DeleteReportDefinitionResultSchema,
  GetReportDefinitionResultSchema,
  ImportApplicationUsageResultSchema,
  ListReportDefinitionsResultSchema,
  PutReportDefinitionResultSchema,
  S3BucketRegionSchema,
  S3BucketSchema,
  S3KeySchema,
  S3PrefixSchema,
  UpdateReportDefinitionResultSchema,
} from './components'

export const contract = {
  getReportDefinitionReportId: oc
    .route({
      method: 'GET',
      path: '/reportDefinition/{reportId}',
      description:
        'Retrieves the definition of a report already configured in AWS Application Cost Profiler.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetReportDefinitionResultSchema),
  putReportDefinitionReportId: oc
    .route({
      method: 'PUT',
      path: '/reportDefinition/{reportId}',
      description: 'Updates existing report in AWS Application Cost Profiler.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    )
    .output(UpdateReportDefinitionResultSchema),
  deleteReportDefinitionReportId: oc
    .route({
      method: 'DELETE',
      path: '/reportDefinition/{reportId}',
      description:
        'Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DeleteReportDefinitionResultSchema),
  postImportApplicationUsage: oc
    .route({
      method: 'POST',
      path: '/importApplicationUsage',
      description:
        '<p>Ingests application usage data from Amazon Simple Storage Service (Amazon S3).</p> <p>The data must already exist in the S3 location. As part of the action, AWS Application Cost Profiler copies the object from your S3 bucket to an S3 bucket owned by Amazon for processing asynchronously.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        sourceS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the bucket.')),
              ]),
              key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('Key of the object.'))]),
              region: v.intersect([
                S3BucketRegionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
          ),
        ),
      }),
    )
    .output(ImportApplicationUsageResultSchema),
  getReportDefinition: oc
    .route({
      method: 'GET',
      path: '/reportDefinition',
      description:
        '<p>Retrieves a list of all reports and their configurations for your AWS account.</p> <p>The maximum number of reports is one.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.minCodePoints(1),
            v.maxCodePoints(102400),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(ListReportDefinitionsResultSchema),
  postReportDefinition: oc
    .route({
      method: 'POST',
      path: '/reportDefinition',
      description: 'Creates the report definition for a report in Application Cost Profiler.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        reportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9A-Za-z\.\-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          ),
        ),
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    )
    .output(PutReportDefinitionResultSchema),
}
