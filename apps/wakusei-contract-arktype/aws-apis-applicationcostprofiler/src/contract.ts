import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        reportDescription: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Required. Description of the report.'),
        reportFrequency: type("'MONTHLY' | 'DAILY' | 'ALL'").describe(
          'Required. The cadence to generate the report.',
        ),
        format: type("'CSV' | 'PARQUET'").describe(
          'Required. The format to use for the generated report.',
        ),
        destinationS3Location: type({
          'bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the S3 bucket.')),
          'prefix?': type(S3PrefixSchema).and(
            type('unknown').describe('Prefix for the location to write to.'),
          ),
        }).describe(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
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
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        sourceS3Location: type({
          'bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the bucket.')),
          'key?': type(S3KeySchema).and(type('unknown').describe('Key of the object.')),
          'region?': type(S3BucketRegionSchema).and(
            type('unknown').describe(
              'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
            ),
          ),
        }).describe(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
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
      type({
        'nextToken?': type('string')
          .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'),
          ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          ),
        reportDescription: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Required. Description of the report.'),
        reportFrequency: type("'MONTHLY' | 'DAILY' | 'ALL'").describe(
          'Required. The cadence to generate the report.',
        ),
        format: type("'CSV' | 'PARQUET'").describe(
          'Required. The format to use for the generated report.',
        ),
        destinationS3Location: type({
          'bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the S3 bucket.')),
          'prefix?': type(S3PrefixSchema).and(
            type('unknown').describe('Prefix for the location to write to.'),
          ),
        }).describe(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
        ),
      }),
    )
    .output(PutReportDefinitionResultSchema),
}
